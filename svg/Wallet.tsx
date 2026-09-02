import SvgComponent from "@/interface/SvgComponents";

const Wallet: SvgComponent = (props) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 10H2" />
      <circle cx="18" cy="14" r="1" />
    </svg>
  );
};
export default Wallet;
