import { cn } from "cn";
import { FiCheck } from "react-icons/fi";
import languages from "../../data/v2/languages";
import { setLanguage, useLanguage } from "../../utils/googleTranslate";

// "Choose your language" list, used in the mobile drawer and desktop pop-up
const LanguagePicker = ({ onSelect, listClassName }) => {
  const currentLanguage = useLanguage();

  const handleSelect = (code) => {
    onSelect?.();
    setLanguage(code);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <span className="text-deep-teal text-xs font-semibold tracking-[1.4px] uppercase">
          Language
        </span>
        <h2 className="text-royal-purple text-[28px] leading-9 text-left">
          Choose your language
        </h2>
      </div>
      <ul className={cn("grid gap-3 list-none", listClassName)}>
        {languages.map((language) => {
          const isSelected = language.code === currentLanguage;

          return (
            <li key={language.code}>
              <button
                onClick={() => handleSelect(language.code)}
                aria-pressed={isSelected}
                lang={language.code}
                translate="no"
                className={cn(
                  "notranslate flex h-[60px] w-full items-center gap-3 rounded-[14px] px-5 text-left cursor-pointer transition-colors",
                  isSelected
                    ? "border-[1.5px] border-royal-purple bg-[#ede6f5]"
                    : "border border-[#e6e0d3] bg-white hover:border-royal-purple/50",
                )}
              >
                <span className="flex-1 text-royal-purple text-[17px] font-semibold">
                  {language.label}
                </span>
                <span className="text-deep-teal text-[13px] font-semibold tracking-[1.2px]">
                  {language.short}
                </span>
                {isSelected && (
                  <FiCheck
                    size={22}
                    strokeWidth={2}
                    className="text-royal-purple"
                  />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default LanguagePicker;
