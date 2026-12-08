import './RollingLetters.css';

// Renders each letter twice inside a clipped track, so CSS can roll the letters up.
// Classes are prefixed per user (e.g. "logo" -> .logo-letter, .logo-letter__track, .logo-word-1),
// and each track gets --letter-index for staggering. The parent should carry the accessible name.
// For the shared hover roll, use classPrefix="rolling" (styles in RollingLetters.css).
const RollingLetters = ({ words, classPrefix }) => {
  return words.map((word, wordIndex) => {
    const offset = words.slice(0, wordIndex).join('').length;

    return word.split('').map((character, letterIndex) => {
      // A plain space would collapse inside its own block, so keep its width.
      const letter = character === ' ' ? ' ' : character;

      return (
        <span
          key={`${wordIndex}-${letterIndex}`}
          className={`${classPrefix}-letter ${classPrefix}-word-${wordIndex + 1}`}
          aria-hidden="true"
        >
          <span
            className={`${classPrefix}-letter__track`}
            style={{ '--letter-index': offset + letterIndex }}
          >
            <span>{letter}</span>
            <span>{letter}</span>
          </span>
        </span>
      );
    });
  });
};

export default RollingLetters;
