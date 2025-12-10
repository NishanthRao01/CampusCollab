const FileUploader = ({ onChange, label = 'Upload screenshots', accept = 'image/*', multiple = true }) => {
  const handleChange = (event) => {
    const files = Array.from(event.target.files || []);
    const validFiles = files.filter((file) => {
      const maxSize = 10 * 1024 * 1024; // 10MB
      if (file.size > maxSize) {
        alert(`File ${file.name} is too large. Maximum size is 10MB.`);
        return false;
      }
      return true;
    });
    onChange?.(validFiles);
  };

  return (
    <label className="flex w-full cursor-pointer flex-col rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center text-sm text-slate-500 hover:border-brand focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/20">
      <span className="font-medium text-slate-700">{label}</span>
      <span className="text-xs text-slate-400">PNG, JPG, PDF up to 10MB</span>
      <input
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleChange}
        className="hidden"
        aria-label={label}
      />
    </label>
  );
};

export default FileUploader;

