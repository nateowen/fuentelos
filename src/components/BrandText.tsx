export default function BrandText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(™)/).map((part, i) =>
        part === "™" ? (
          <span key={i} className="text-[0.55em] leading-none align-[0.57em]">™</span>
        ) : (
          part
        )
      )}
    </>
  );
}
