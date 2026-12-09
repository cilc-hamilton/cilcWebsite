import Button from "./Button";
import { cn } from "cn";
import { FiArrowUpRight, FiInfo } from "react-icons/fi";
import { donateLinks } from "../../data/v2/contact";

// Purple card with the CanadaHelps / PayPal donate buttons
const DonationCard = ({ title, className }) => {
  return (
    <div
      className={cn(
        "flex flex-col gap-3.5 rounded-2xl bg-royal-purple p-7",
        className,
      )}
    >
      <h3 className="text-warm-white text-[26px] font-normal">{title}</h3>
      <div className="flex flex-col gap-3">
        <a href={donateLinks.canadaHelps} target="_blank" rel="noopener noreferrer">
          <Button
            variant="primaryLight"
            size="lg"
            className="flex w-full items-center justify-center gap-2 px-7 py-3.5"
          >
            Donate with CanadaHelps <FiArrowUpRight size={18} strokeWidth={2} />
          </Button>
        </a>
        <a href={donateLinks.payPal} target="_blank" rel="noopener noreferrer">
          <Button
            variant="outlineLight"
            size="lg"
            className="flex w-full items-center justify-center gap-2 px-7 py-3.5"
          >
            Donate with PayPal <FiArrowUpRight size={18} strokeWidth={2} />
          </Button>
        </a>
      </div>
      <div className="flex gap-2.5">
        <FiInfo size={18} strokeWidth={2} className="mt-0.5 shrink-0 text-[#e6e0f2]" />
        <p className="text-[#e6e0f2] text-[15px] leading-[23px]">
          If you are looking to{" "}
          <a
            href={donateLinks.canadaHelps}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#9cc8ff] underline hover:opacity-80"
          >
            become a member
          </a>
          , the option exists in the CanadaHelps link only.
        </p>
      </div>
    </div>
  );
};

export default DonationCard;
