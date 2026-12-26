export default function PostDate({ date }: { date: string }) {
  return (
    <p className="note">
      <time dateTime={date}>
        {new Date(date).toLocaleDateString("en-GB", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </time>
    </p>
  );
}
