"use client";
import { useState } from "react";

// Make the photo smaller in the browser, so it uploads fast and the site stays quick
async function shrink(file: File, longest: number) {
  const picture = await createImageBitmap(file);
  const scale = Math.min(1, longest / Math.max(picture.width, picture.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(picture.width * scale);
  canvas.height = Math.round(picture.height * scale);
  const pen = canvas.getContext("2d")!;
  // A see-through picture gets a white ground
  pen.fillStyle = "#fff";
  pen.fillRect(0, 0, canvas.width, canvas.height);
  pen.drawImage(picture, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.8);
}

export default function PhotoInput({
  name,
  current,
  longest,
  wide = false,
}: {
  name: string;
  current: string | null;
  longest: number;
  wide?: boolean;
}) {
  const [photo, setPhoto] = useState("");
  const [problem, setProblem] = useState("");
  const shown = photo || current;

  return (
    <div className={wide ? "photo wide" : "photo"}>
      {shown ? (
        // eslint-disable-next-line @next/next/no-img-element -- a preview, not a page photo
        <img src={shown} alt="" />
      ) : (
        <div className="noimg">No photo yet</div>
      )}
      <input type="hidden" name={name} value={photo} />
      <label className="btn">
        {current ? "Change photo" : "Choose a photo"}
        <input
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            try {
              setPhoto(await shrink(file, longest));
              setProblem("");
            } catch {
              setProblem("This photo cannot be opened. Please try a JPG or PNG.");
            }
          }}
        />
      </label>
      {photo && <small className="mu">New photo. Press save to keep it.</small>}
      {problem && (
        <small role="alert" className="say no">
          {problem}
        </small>
      )}
    </div>
  );
}
