import React, { useCallback } from "react";
import { useDropzone } from "react-dropzone";

function TeamDropzone() {
  const onDrop = useCallback(() => {
    // Do something with the files
  }, []);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  return (
    <div
      {...getRootProps()}
      className="flex w-full h-16 bg-gray-50 shadow-lg 
      rounded-2xl items-center justify-center cursor-pointer"
    >
      <input {...getInputProps()} />
      {isDragActive ? (
        <p>Drop the files here ...</p>
      ) : (
        <p>Drag drop some files here, or click to select files</p>
      )}
    </div>
  );
}

export default TeamDropzone;
