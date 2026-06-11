export function SubjectTag({ subject }: { subject: string }) {
  return (
    <span
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-riles-gold bg-riles-gold-light text-[10px] font-extrabold uppercase text-riles-maroon shadow-sm sm:h-10 sm:w-10 sm:text-xs"
      title={subject}
    >
      {subject.slice(0, 4)}
    </span>
  );
}
