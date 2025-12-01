const FileUploader = ({ onChange, label = 'Upload screenshots', accept = 'image/*', multiple = true }) => {
  const handleChange = (event) => {
    const files = Array.from(event.target.files || []);
    onChange?.(files);
  };

  return (
    <label className="flex w-full cursor-pointer flex-col rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center text-sm text-slate-500 hover:border-brand">
      <span className="font-medium text-slate-700">{label}</span>
      <span className="text-xs text-slate-400">PNG, JPG, PDF up to 10MB</span>
      <input
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleChange}
        className="hidden"
      />
    </label>
  );
};

export default FileUploader;

