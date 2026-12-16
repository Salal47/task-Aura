function OfficePreview({ fileUrl }) {
  const viewerUrl =
    `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(fileUrl)}`;

  return (
    <iframe
      src={viewerUrl}
      width="100%"
      height="600px"
      title="Office Document Preview"
      style={{ border: "none" }}
    />
  );
}

export default OfficePreview;