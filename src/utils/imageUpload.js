/**
 * Compresses JPG/PNG images to lightweight WebP in the browser (max 1400px wide)
 * before uploading to Cloudflare R2 so blog pages stay fast and storage lasts years.
 */
async function compressToWebP(file, maxDimension = 1400, quality = 0.82) {
  // Keep animated GIFs and tiny WebP files untouched
  if (
    file.type === "image/gif" ||
    (file.type === "image/webp" && file.size < 180 * 1024)
  ) {
    return file;
  }

  return new Promise((resolve) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);

      let { width, height } = img;
      if (width > maxDimension || height > maxDimension) {
        if (width >= height) {
          height = Math.round((height * maxDimension) / width);
          width = maxDimension;
        } else {
          width = Math.round((width * maxDimension) / height);
          height = maxDimension;
        }
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(file);
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            resolve(file);
            return;
          }
          const baseName = (file.name || "image").replace(/\.[^.]+$/, "");
          const webpFile = new File([blob], `${baseName}.webp`, {
            type: "image/webp",
          });
          resolve(webpFile.size < file.size ? webpFile : file);
        },
        "image/webp",
        quality
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(file);
    };

    img.src = objectUrl;
  });
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.readAsDataURL(file);
  });
}

/**
 * Compresses and uploads an image to Cloudflare R2 via /api/upload.
 * Falls back gracefully to local compressed Data URL during plain `npm run dev`.
 */
export async function uploadImageToCloud(file, folder = "blog") {
  if (!file) throw new Error("No image selected.");

  const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
  if (!allowedTypes.includes(file.type)) {
    throw new Error("Only JPG, PNG, WebP, and GIF images are supported.");
  }

  const optimizedFile = await compressToWebP(file);
  const formData = new FormData();
  formData.append("file", optimizedFile);
  formData.append("folder", folder);

  try {
    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
      credentials: "include",
    });

    const contentType = response.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      const data = await response.json();
      if (response.ok && data.ok && data.url) {
        return { url: data.url, mode: "r2" };
      }
      if (response.status === 401) {
        throw new Error("Admin session expired. Please log out and sign in again.");
      }
      throw new Error(data.message || "Image upload failed.");
    }
  } catch (err) {
    // Re-throw real server/auth validation errors; fall back only when /api/upload isn't running locally
    if (
      err?.message?.includes("Admin session expired") ||
      err?.message?.includes("upload limit") ||
      err?.message?.includes("Only WebP")
    ) {
      throw err;
    }
  }

  const localDataUrl = await fileToDataUrl(optimizedFile);
  return { url: localDataUrl, mode: "local" };
}