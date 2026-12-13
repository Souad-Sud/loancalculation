"use client";

type HouseImageProps = {
  imageUrl: string;
  uploading: boolean;
  onUpload: (file: File) => void;
  onRemove: () => void;
};

export default function HouseImage({
  imageUrl,
  uploading,
  onUpload,
  onRemove,
}: HouseImageProps) {
  return (
    <div className="mt-6 border-t border-gray-100 pt-5">
      <h2 className="font-semibold text-gray-900 mb-3">
        My House{" "}
        <span className="text-gray-400 text-sm font-normal">(Optional)</span>
      </h2>
      <div className="h-64 w-full overflow-hidden rounded-2xl bg-purple-100 mb-10">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt="My house"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-purple-600">
            No image uploaded
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        <label className="inline-flex cursor-pointer rounded-xl bg-purple-700 px-5 py-2 text-white hover:bg-purple-800">
          {uploading
            ? "Uploading..."
            : imageUrl
              ? "Change house picture"
              : "Upload house picture"}
          <input
            type="file"
            accept="image/*"
            disabled={uploading}
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) onUpload(file);
              event.currentTarget.value = "";
            }}
          />
        </label>

        {imageUrl && (
          <button
            type="button"
            onClick={onRemove}
            disabled={uploading}
            className="rounded-xl border bg-red-700 text-amber-50 border-gray-200 px-5 py-2  hover:bg-gray-50 disabled:opacity-50"
          >
            Remove picture
          </button>
        )}
      </div>
      <p className="mt-2 text-xs text-gray-400">Maximum file size: 5 MB.</p>
    </div>
  );
}
