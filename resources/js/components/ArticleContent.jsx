const ArticleContent = ({ artikel, sizeClass = "text-base" }) => {
  if (!artikel) return null;

  const raw =
    artikel.content && artikel.content.trim()
      ? artikel.content
      : [artikel.para1, artikel.para2, artikel.para3, artikel.para4]
          .filter(Boolean)
          .join("\n\n");

  const blocks = raw
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div className={`space-y-5 leading-[1.85] text-slate-800 dark:text-slate-200 ${sizeClass}`}>
      {blocks.map((block, idx) => {
        if (block.startsWith("## ")) {
          return (
            <h2
              key={idx}
              className="font-serif text-xl sm:text-2xl font-bold text-[#1B365D] dark:text-white pt-3 tracking-tight"
            >
              {block.replace(/^##\s+/, "")}
            </h2>
          );
        }
        if (block.startsWith("> ")) {
          return (
            <blockquote
              key={idx}
              className="border-l-4 border-[#005A9C] dark:border-[#60C1E5] bg-slate-100/70 dark:bg-slate-900/80 px-5 py-4 rounded-r-xl font-serif italic text-[#1B365D] dark:text-slate-200"
            >
              {block.replace(/^>\s+/, "")}
            </blockquote>
          );
        }
        return <p key={idx}>{block}</p>;
      })}
    </div>
  );
};

export default ArticleContent;
