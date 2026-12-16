import { forwardRef, ReactNode, type SVGProps } from "react";

export interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
}

const createIcon = (displayName: string, children: ReactNode) => {
  const Icon = forwardRef<SVGSVGElement, IconProps>(
    ({ size = 24, className, ...props }, ref) => (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        {...props}
      >
        {children}
      </svg>
    ),
  );
  Icon.displayName = displayName;
  return Icon;
};

export const AddIcon = createIcon(
  "AddIcon",
  <>
    <path
      d="M12 5V19M5 12H19"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const AnalyticsIcon = createIcon(
  "AnalyticsIcon",
  <>
    <path
      d="M18 20V10M12 20V4M6 20V14"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const AttachmentIcon = createIcon(
  "AttachmentIcon",
  <>
    <path
      d="M21.4398 11.05L12.2498 20.24C9.90692 22.5829 6.10268 22.5829 3.7598 20.24C1.41692 17.8972 1.41692 14.0929 3.7598 11.75L12.9498 2.56004C14.5117 0.998122 17.0479 0.998122 18.6098 2.56004C20.1717 4.12196 20.1717 6.65812 18.6098 8.22004L9.4098 17.41C8.62884 18.191 7.36076 18.191 6.5798 17.41C5.79884 16.6291 5.79884 15.361 6.5798 14.58L15.0698 6.10004"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const BathroomIcon = createIcon(
  "BathroomIcon",
  <>
    <path
      d="M7 7C7 4.24042 9.24042 2 12 2C14.7596 2 17 4.24042 17 7M4 11H20V19C20 20.1038 19.1038 21 18 21H6C4.89617 21 4 20.1038 4 19V11L7 7"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const BedroomIcon = createIcon(
  "BedroomIcon",
  <>
    <path
      d="M3 10V21M21 10V21M2 14H22M6 10C6 8.34425 7.34425 7 9 7C10.6557 7 12 8.34425 12 10M12 10C12 8.34425 13.3443 7 15 7C16.6557 7 18 8.34425 18 10"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const BidIcon = createIcon(
  "BidIcon",
  <>
    <path
      d="M11 3.99998H4C2.89617 3.99998 2 4.89615 2 5.99998V20C2 21.1038 2.89617 22 4 22H18C19.1038 22 20 21.1038 20 20V13M18.5 2.49998C19.3279 1.67211 20.6721 1.67211 21.5 2.49998C22.3279 3.32785 22.3279 4.67211 21.5 5.49998L12 15L8 16L9 12L18.5 2.49998L11 3.99998"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const BookmarkIcon = createIcon(
  "BookmarkIcon",
  <>
    <path
      d="M19 21L12 16L5 21V5C5 3.89617 5.89617 3 7 3H17C18.1038 3 19 3.89617 19 5V21"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const CalendarIcon = createIcon(
  "CalendarIcon",
  <>
    <path
      d="M5 4H19C20.1038 4 21 4.89617 21 6V20C21 21.1038 20.1038 22 19 22H5C3.89617 22 3 21.1038 3 20V6C3 4.89617 3.89617 4 5 4V4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16 2V6M8 2V6M3 10H21"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const ChartIcon = createIcon(
  "ChartIcon",
  <>
    <path
      d="M3 3V21H21M18.7 8L13.6 13.2L10.8 10.5L7 14.3"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const ChatIcon = createIcon(
  "ChatIcon",
  <>
    <path
      d="M21 11.5C21.0034 12.8198 20.6951 14.1219 20.1 15.3C18.0702 18.8683 13.7802 20.4761 9.90519 19.1207C6.03016 17.7652 3.6776 13.834 4.31457 9.77847C4.95155 5.72294 8.39602 2.70219 12.5 2.59998C13.4 2.59998 14.3 2.79998 15.1 3.09998"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13 13H7M11 9H7"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const ClientIcon = createIcon(
  "ClientIcon",
  <>
    <path
      d="M17 21V19C17 16.7923 15.2077 15 13 15H5C2.79234 15 1 16.7923 1 19V21"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M5 7C5 8.42906 5.7624 9.74957 7 10.4641C8.2376 11.1786 9.7624 11.1786 11 10.4641C12.2376 9.74957 13 8.42906 13 7C13 4.79234 11.2077 3 9 3C6.79234 3 5 4.79234 5 7H5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M23 21V19C22.9986 17.1771 21.765 15.5857 20 15.13M16 3.13C17.7699 3.58317 19.0078 5.178 19.0078 7.005C19.0078 8.83201 17.7699 10.4268 16 10.88"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const ClockIcon = createIcon(
  "ClockIcon",
  <>
    <path
      d="M2 12C2 17.5192 6.48085 22 12 22C17.5192 22 22 17.5192 22 12C22 6.48085 17.5192 2 12 2C6.48085 2 2 6.48085 2 12V12"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 6V12L16 14"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const CommissionIcon = createIcon(
  "CommissionIcon",
  <>
    <path
      d="M2 12C2 17.5192 6.48085 22 12 22C17.5192 22 22 17.5192 22 12C22 6.48085 17.5192 2 12 2C6.48085 2 2 6.48085 2 12V12"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16 8L8 16M8 8L16 16"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const CompletedIcon = createIcon(
  "CompletedIcon",
  <>
    <path
      d="M22.0001 11.08V12C21.9975 16.4287 19.0824 20.3282 14.8354 21.5839C10.5885 22.8396 6.02145 21.1523 3.61101 17.4371C1.20057 13.7218 1.52092 8.86365 4.39833 5.49708C7.27574 2.13051 12.0248 1.05753 16.0701 2.86001"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M22 4L12 14.01L9 11.01"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const ConsultationsIcon = createIcon(
  "ConsultationsIcon",
  <>
    <path
      d="M17 21V19C17 16.7923 15.2077 15 13 15H5C2.79234 15 1 16.7923 1 19V21"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M5 7C5 8.42906 5.7624 9.74957 7 10.4641C8.2376 11.1786 9.7624 11.1786 11 10.4641C12.2376 9.74957 13 8.42906 13 7C13 4.79234 11.2077 3 9 3C6.79234 3 5 4.79234 5 7H5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M23 21V19C22.9986 17.1771 21.765 15.5857 20 15.13M16 3.13C17.7699 3.58317 19.0078 5.178 19.0078 7.005C19.0078 8.83201 17.7699 10.4268 16 10.88"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const ContractIcon = createIcon(
  "ContractIcon",
  <>
    <path
      d="M14 2H6C4.89617 2 4 2.89617 4 4V20C4 21.1038 4.89617 22 6 22H18C19.1038 22 20 21.1038 20 20V8L14 2"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14 2V8H20M16 13H8M16 17H8M10 9H8"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const CopyIcon = createIcon(
  "CopyIcon",
  <>
    <path
      d="M11 9H20C21.1038 9 22 9.89617 22 11V20C22 21.1038 21.1038 22 20 22H11C9.89617 22 9 21.1038 9 20V11C9 9.89617 9.89617 9 11 9V9"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M5 15H4C2.89617 15 2 14.1038 2 13V4C2 2.89617 2.89617 2 4 2H13C14.1038 2 15 2.89617 15 4V5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const CreditCardIcon = createIcon(
  "CreditCardIcon",
  <>
    <path
      d="M3 4H21C22.1038 4 23 4.89617 23 6V18C23 19.1038 22.1038 20 21 20H3C1.89617 20 1 19.1038 1 18V6C1 4.89617 1.89617 4 3 4V4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M1 10H23"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const DashboardIcon = createIcon(
  "DashboardIcon",
  <>
    <path
      d="M4 3H9C9.55192 3 10 3.44808 10 4V9C10 9.55192 9.55192 10 9 10H4C3.44808 10 3 9.55192 3 9V4C3 3.44808 3.44808 3 4 3V3"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15 3H20C20.5519 3 21 3.44808 21 4V9C21 9.55192 20.5519 10 20 10H15C14.4481 10 14 9.55192 14 9V4C14 3.44808 14.4481 3 15 3V3"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M4 14H9C9.55192 14 10 14.4481 10 15V20C10 20.5519 9.55192 21 9 21H4C3.44808 21 3 20.5519 3 20V15C3 14.4481 3.44808 14 4 14V14"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15 14H20C20.5519 14 21 14.4481 21 15V20C21 20.5519 20.5519 21 20 21H15C14.4481 21 14 20.5519 14 20V15C14 14.4481 14.4481 14 15 14V14"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const DecorIcon = createIcon(
  "DecorIcon",
  <>
    <path
      d="M12 2L2 7L12 12L22 7L12 2V2M2 17L12 22L22 17M2 12L12 17L22 12"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const DeleteIcon = createIcon(
  "DeleteIcon",
  <>
    <path
      d="M3 6H21M19 6V20C19 21.1038 18.1038 22 17 22H7C5.89617 22 5 21.1038 5 20V6M8 6V4C8 2.89617 8.89617 2 10 2H14C15.1038 2 16 2.89617 16 4V6"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const DesignerIcon = createIcon(
  "DesignerIcon",
  <>
    <path
      d="M14.6999 6.30003C14.3187 6.68887 14.3187 7.31118 14.6999 7.70003L16.2999 9.30003C16.6887 9.68117 17.311 9.68117 17.6999 9.30003L21.4699 5.53003C22.4995 7.80529 22.012 10.4804 20.2461 12.2463C18.4802 14.0122 15.8051 14.4996 13.5299 13.47L6.61986 20.38C5.79198 21.2079 4.44773 21.2079 3.61986 20.38C2.79198 19.5522 2.79198 18.2079 3.61986 17.38L10.5299 10.47C9.50025 8.19476 9.98766 5.51966 11.7536 3.75375C13.5195 1.98783 16.1946 1.50043 18.4699 2.53003L14.6999 6.30003V6.30003"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const DownloadIcon = createIcon(
  "DownloadIcon",
  <>
    <path
      d="M21 15V19C21 20.1038 20.1038 21 19 21H5C3.89617 21 3 20.1038 3 19V15M7 10L12 15L17 10M12 15V3"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const EarningsIcon = createIcon(
  "EarningsIcon",
  <>
    <path
      d="M12 1V23M17 5H9.5C7.5683 5 6 6.5683 6 8.5C6 10.4317 7.5683 12 9.5 12H14.5C16.4317 12 18 13.5683 18 15.5C18 17.4317 16.4317 19 14.5 19H6"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const EditIcon = createIcon(
  "EditIcon",
  <>
    <path
      d="M11 4H4C2.89617 4 2 4.89617 2 6V20C2 21.1038 2.89617 22 4 22H18C19.1038 22 20 21.1038 20 20V13M18.5 2.5C19.3279 1.67213 20.6721 1.67213 21.5 2.5C22.3279 3.32787 22.3279 4.67213 21.5 5.5L12 15L8 16L9 12L18.5 2.5L11 4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const ErrorIcon = createIcon(
  "ErrorIcon",
  <>
    <path
      d="M2 12C2 17.5192 6.48085 22 12 22C17.5192 22 22 17.5192 22 12C22 6.48085 17.5192 2 12 2C6.48085 2 2 6.48085 2 12V12"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15 9L9 15M9 9L15 15"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const ExploreIcon = createIcon(
  "ExploreIcon",
  <>
    <path
      d="M3 12C3 16.9672 7.03276 21 12 21C16.9672 21 21 16.9672 21 12C21 7.03276 16.9672 3 12 3C7.03276 3 3 7.03276 3 12V12"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 8V12L15 15"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const FileUploadIcon = createIcon(
  "FileUploadIcon",
  <>
    <path
      d="M14 2H6C4.89617 2 4 2.89617 4 4V20C4 21.1038 4.89617 22 6 22H18C19.1038 22 20 21.1038 20 20V8L14 2"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14 2V8H20M12 18V12M9 15L12 12L15 15"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const FilterIcon = createIcon(
  "FilterIcon",
  <>
    <path
      d="M22 3H2L10 12.46V19L14 21V12.46L22 3V3"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const FloorPlanIcon = createIcon(
  "FloorPlanIcon",
  <>
    <path
      d="M3 3H21V21H3V3V3M3 12H21M12 3V21"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const FurnitureIcon = createIcon(
  "FurnitureIcon",
  <>
    <path
      d="M6 18V21M18 18V21M4 11H20M5 11V18H19V11M9 11V7C9 5.34425 10.3443 4 12 4C13.6557 4 15 5.34425 15 7V11"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const GrowthIcon = createIcon(
  "GrowthIcon",
  <>
    <path
      d="M23 6L13.5 15.5L8.5 10.5L1 18M17 6H23V12"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const ImageUploadIcon = createIcon(
  "ImageUploadIcon",
  <>
    <path
      d="M5 3H19C20.1038 3 21 3.89617 21 5V19C21 20.1038 20.1038 21 19 21H5C3.89617 21 3 20.1038 3 19V5C3 3.89617 3.89617 3 5 3V3"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7 8.5C7 9.32787 7.67213 10 8.5 10C9.32787 10 10 9.32787 10 8.5C10 7.67213 9.32787 7 8.5 7C7.67213 7 7 7.67213 7 8.5V8.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M21 15L16 10L5 21"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const InPersonIcon = createIcon(
  "InPersonIcon",
  <>
    <path
      d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 5.03276 7.03276 1 12 1C16.9672 1 21 5.03276 21 10V10"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9 10C9 11.6557 10.3443 13 12 13C13.6557 13 15 11.6557 15 10C15 8.34425 13.6557 7 12 7C10.3443 7 9 8.34425 9 10V10"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const InfoIcon = createIcon(
  "InfoIcon",
  <>
    <path
      d="M2 12C2 17.5192 6.48085 22 12 22C17.5192 22 22 17.5192 22 12C22 6.48085 17.5192 2 12 2C6.48085 2 2 6.48085 2 12V12"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 16V12M12 8H12.01"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const InspirationIcon = createIcon(
  "InspirationIcon",
  <>
    <path
      d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const InvoiceIcon = createIcon(
  "InvoiceIcon",
  <>
    <path
      d="M16 21V19C16 16.7923 14.2077 15 12 15H5C2.79234 15 1 16.7923 1 19V21"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M4.5 7C4.5 9.20766 6.29234 11 8.5 11C10.7077 11 12.5 9.20766 12.5 7C12.5 4.79234 10.7077 3 8.5 3C6.29234 3 4.5 4.79234 4.5 7V7"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M20 8V14M23 11H17"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const KitchenIcon = createIcon(
  "KitchenIcon",
  <>
    <path
      d="M18 8H19V5H18M5 8H6V5H5M2 8H22V21H2L18 8"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M6 12C6 12.5519 6.44808 13 7 13C7.55192 13 8 12.5519 8 12C8 11.4481 7.55192 11 7 11C6.44808 11 6 11.4481 6 12V12"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M11 12C11 12.5519 11.4481 13 12 13C12.5519 13 13 12.5519 13 12C13 11.4481 12.5519 11 12 11C11.4481 11 11 11.4481 11 12V12"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16 12C16 12.5519 16.4481 13 17 13C17.5519 13 18 12.5519 18 12C18 11.4481 17.5519 11 17 11C16.4481 11 16 11.4481 16 12V12"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const LeadsIcon = createIcon(
  "LeadsIcon",
  <>
    <path
      d="M20 7H11L8 4H4C2.89617 4 2 4.89617 2 6V18C2 19.1038 2.89617 20 4 20H20C21.1038 20 22 19.1038 22 18V9C22 7.89617 21.1038 7 20 7V7"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const LightingIcon = createIcon(
  "LightingIcon",
  <>
    <path
      d="M12 2V6M12 18V22M4.93 4.93L7.76 7.76M16.24 16.24L19.07 19.07M2 12H6M18 12H22M4.93 19.07L7.76 16.24M16.24 7.76L19.07 4.93"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const LikeIcon = createIcon(
  "LikeIcon",
  <>
    <path
      d="M20.8401 4.60999C19.8086 3.57799 18.4093 2.99817 16.9501 2.99817C15.491 2.99817 14.0916 3.57799 13.0601 4.60999L12.0001 5.66999L10.9401 4.60999C8.79317 2.46305 5.30707 2.46305 3.16012 4.60999C1.01317 6.75694 1.01317 10.243 3.16012 12.39L4.22012 13.45L12.0001 21.23L19.7801 13.45L20.8401 12.39C21.8721 11.3585 22.4519 9.95913 22.4519 8.49999C22.4519 7.04086 21.8721 5.64152 20.8401 4.60999V4.60999"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const LivingRoomIcon = createIcon(
  "LivingRoomIcon",
  <>
    <path
      d="M17 10H21V21H3V10H7V7C7 4.24042 9.24042 2 12 2C14.7596 2 17 4.24042 17 7V10V10"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const MessageIcon = createIcon(
  "MessageIcon",
  <>
    <path
      d="M21 15C21 16.1038 20.1038 17 19 17H7L3 21V5C3 3.89617 3.89617 3 5 3H19C20.1038 3 21 3.89617 21 5V15"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const MessagesIcon = createIcon(
  "MessagesIcon",
  <>
    <path
      d="M21 15C21 16.1038 20.1038 17 19 17H7L3 21V5C3 3.89617 3.89617 3 5 3H19C20.1038 3 21 3.89617 21 5V15"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const NotificationsIcon = createIcon(
  "NotificationsIcon",
  <>
    <path
      d="M18 8C18 4.68851 15.3115 2 12 2C8.68851 2 6 4.68851 6 8C6 15 3 17 3 17H21C28 17 18 15 18 8M13.73 21C13.3722 21.6168 12.7131 21.9965 12 21.9965C11.2869 21.9965 10.6278 21.6168 10.27 21"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <rect width="24" height="24" fill="white" />
  </>,
);

export const OfficeIcon = createIcon(
  "OfficeIcon",
  <>
    <path
      d="M4 7H20C21.1038 7 22 7.89617 22 9V19C22 20.1038 21.1038 21 20 21H4C2.89617 21 2 20.1038 2 19V9C2 7.89617 2.89617 7 4 7V7"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8 7V3H16V7"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const PaymentIcon = createIcon(
  "PaymentIcon",
  <>
    <path
      d="M3 4H21C22.1038 4 23 4.89617 23 6V18C23 19.1038 22.1038 20 21 20H3C1.89617 20 1 19.1038 1 18V6C1 4.89617 1.89617 4 3 4V4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M1 10H23"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const PhoneIcon = createIcon(
  "PhoneIcon",
  <>
    <path
      d="M21.9999 16.92V19.92C22.0022 20.4831 21.767 21.0211 21.352 21.4018C20.937 21.7825 20.3808 21.9707 19.8199 21.92C16.7428 21.5856 13.7869 20.5341 11.1899 18.85C8.77377 17.3146 6.72528 15.2661 5.18994 12.85C3.49992 10.2412 2.44818 7.27097 2.11994 4.17998C2.06941 3.62085 2.25621 3.06623 2.63471 2.6516C3.0132 2.23697 3.54853 2.0005 4.10994 1.99998H7.10994C8.1138 1.9901 8.96944 2.72594 9.10994 3.71998C9.23656 4.68004 9.47139 5.6227 9.80994 6.52998C10.0847 7.26085 9.90896 8.08478 9.35994 8.63998L8.08994 9.90998C9.5135 12.4135 11.5864 14.4864 14.0899 15.91L15.3599 14.64C15.9151 14.091 16.7391 13.9152 17.4699 14.19C18.3772 14.5285 19.3199 14.7634 20.2799 14.89C21.2855 15.0318 22.0251 15.9048 21.9999 16.92V16.92"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const PieChartIcon = createIcon(
  "PieChartIcon",
  <>
    <path
      d="M21.21 15.89C19.4598 20.0289 15.1638 22.492 10.7077 21.9115C6.25168 21.331 2.7301 17.8494 2.09874 13.4003C1.46738 8.95117 3.88133 4.6273 7.99995 2.83M22 12C22 6.48085 17.5191 2 12 2V12L21.21 15.89"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const PortfolioIcon = createIcon(
  "PortfolioIcon",
  <>
    <path
      d="M5 3H19C20.1038 3 21 3.89617 21 5V19C21 20.1038 20.1038 21 19 21H5C3.89617 21 3 20.1038 3 19V5C3 3.89617 3.89617 3 5 3V3"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7 8.5C7 9.32787 7.67213 10 8.5 10C9.32787 10 10 9.32787 10 8.5C10 7.67213 9.32787 7 8.5 7C7.67213 7 7 7.67213 7 8.5V8.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M21 15L16 10L5 21"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const ProfileIcon = createIcon(
  "ProfileIcon",
  <>
    <path
      d="M20 21V19C20 16.7923 18.2077 15 16 15H8C5.79234 15 4 16.7923 4 19V21"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8 7C8 9.20766 9.79234 11 12 11C14.2077 11 16 9.20766 16 7C16 4.79234 14.2077 3 12 3C9.79234 3 8 4.79234 8 7V7"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const ProjectIcon = createIcon(
  "ProjectIcon",
  <>
    <path
      d="M12 2L2 7L12 12L22 7L12 2V2M2 17L12 22L22 17M2 12L12 17L22 12"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const ProjectsIcon = createIcon(
  "ProjectsIcon",
  <>
    <path
      d="M3 7V17C3 18.1038 3.89617 19 5 19H19C20.1038 19 21 18.1038 21 17V7C21 5.89617 20.1038 5 19 5H5C3.89617 5 3 5.89617 3 7V7"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M3 10H21M7 15H7.01M11 15H11.01"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const RatingStarIcon = createIcon(
  "RatingStarIcon",
  <>
    <path
      d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2V2"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const RefreshIcon = createIcon(
  "RefreshIcon",
  <>
    <path
      d="M23 4V10H17M1 20V14H7M3.51 9C4.54088 6.08681 6.99427 3.90622 10.0083 3.22426C13.0223 2.5423 16.1754 3.45435 18.36 5.64L23 10M1 14L5.64 18.36C7.82456 20.5457 10.9777 21.4577 13.9917 20.7757C17.0057 20.0938 19.4591 17.9132 20.49 15"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const ReplyIcon = createIcon(
  "ReplyIcon",
  <>
    <path
      d="M9 17L4 12L9 7M20 18V16C20 13.7923 18.2077 12 16 12H4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const RevenueIcon = createIcon(
  "RevenueIcon",
  <>
    <path
      d="M22 12H18L15 21L9 3L6 12H2"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const ReviewIcon = createIcon(
  "ReviewIcon",
  <>
    <path
      d="M21 15C21 16.1038 20.1038 17 19 17H7L3 21V5C3 3.89617 3.89617 3 5 3H19C20.1038 3 21 3.89617 21 5V15"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8 9H16M8 13H13"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const ReviewsIcon = createIcon(
  "ReviewsIcon",
  <>
    <path
      d="M21 11.5C21.0034 12.8199 20.6951 14.1219 20.1 15.3C18.0702 18.8684 13.7802 20.4761 9.90519 19.1207C6.03016 17.7653 3.6776 13.834 4.31457 9.77849C4.95155 5.72296 8.39602 2.70221 12.5 2.6C13.4 2.6 14.3 2.8 15.1 3.1"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M11 15H11.01M16 11L11 16L8.5 13.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const RoomLayoutIcon = createIcon(
  "RoomLayoutIcon",
  <>
    <path
      d="M21 3H3V21H21V3V3M9 3V21M3 9H21"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const SaveIcon = createIcon(
  "SaveIcon",
  <>
    <path
      d="M19 21H5C3.89617 21 3 20.1038 3 19V5C3 3.89617 3.89617 3 5 3H16L21 8V19C21 20.1038 20.1038 21 19 21V21"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M17 21V13H7V21M7 3V8H15"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const SearchIcon = createIcon(
  "SearchIcon",
  <>
    <path
      d="M3 11C3 15.4153 6.58468 19 11 19C15.4153 19 19 15.4153 19 11C19 6.58468 15.4153 3 11 3C6.58468 3 3 6.58468 3 11V11"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M20.9999 21L16.6499 16.65"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const SendIcon = createIcon(
  "SendIcon",
  <>
    <path
      d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2V2"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const SettingsIcon = createIcon(
  "SettingsIcon",
  <>
    <path
      d="M9 12C9 13.6557 10.3443 15 12 15C13.6557 15 15 13.6557 15 12C15 10.3443 13.6557 9 12 9C10.3443 9 9 10.3443 9 12V12"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M19.4 15C19.1277 15.6171 19.2583 16.3378 19.73 16.82L19.79 16.88C20.1656 17.2551 20.3766 17.7642 20.3766 18.295C20.3766 18.8258 20.1656 19.3349 19.79 19.71C19.4149 20.0856 18.9058 20.2966 18.375 20.2966C17.8442 20.2966 17.3351 20.0856 16.96 19.71L16.9 19.65C16.4178 19.1783 15.6971 19.0477 15.08 19.32C14.4755 19.5791 14.0826 20.1724 14.08 20.83V21C14.08 22.1038 13.1838 23 12.08 23C10.9762 23 10.08 22.1038 10.08 21V20.91C10.0642 20.2327 9.63587 19.6339 9 19.4C8.38291 19.1277 7.66219 19.2583 7.18 19.73L7.12 19.79C6.74486 20.1656 6.23582 20.3766 5.705 20.3766C5.17418 20.3766 4.66514 20.1656 4.29 19.79C3.91445 19.4149 3.70343 18.9058 3.70343 18.375C3.70343 17.8442 3.91445 17.3351 4.29 16.96L4.35 16.9C4.82167 16.4178 4.95235 15.6971 4.68 15.08C4.42093 14.4755 3.82764 14.0826 3.17 14.08H3C1.89617 14.08 1 13.1838 1 12.08C1 10.9762 1.89617 10.08 3 10.08H3.09C3.76733 10.0642 4.36613 9.63587 4.6 9C4.87235 8.38291 4.74167 7.66219 4.27 7.18L4.21 7.12C3.83445 6.74486 3.62343 6.23582 3.62343 5.705C3.62343 5.17418 3.83445 4.66514 4.21 4.29C4.58514 3.91445 5.09418 3.70343 5.625 3.70343C6.15582 3.70343 6.66486 3.91445 7.04 4.29L7.1 4.35C7.58219 4.82167 8.30291 4.95235 8.92 4.68H9C9.60447 4.42093 9.99738 3.82764 10 3.17V3C10 1.89617 10.8962 1 12 1C13.1038 1 14 1.89617 14 3V3.09C14.0026 3.74764 14.3955 4.34093 15 4.6C15.6171 4.87235 16.3378 4.74167 16.82 4.27L16.88 4.21C17.2551 3.83445 17.7642 3.62343 18.295 3.62343C18.8258 3.62343 19.3349 3.83445 19.71 4.21C20.0856 4.58514 20.2966 5.09418 20.2966 5.625C20.2966 6.15582 20.0856 6.66486 19.71 7.04L19.65 7.1C19.1783 7.58219 19.0477 8.30291 19.32 8.92V9C19.5791 9.60447 20.1724 9.99738 20.83 10H21C22.1038 10 23 10.8962 23 12C23 13.1038 22.1038 14 21 14H20.91C20.2524 14.0026 19.6591 14.3955 19.4 15V15"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <rect width="24" height="24" fill="white" />
  </>,
);

export const ShareIcon = createIcon(
  "ShareIcon",
  <>
    <path
      d="M15 5C15 6.65575 16.3443 8 18 8C19.6557 8 21 6.65575 21 5C21 3.34425 19.6557 2 18 2C16.3443 2 15 3.34425 15 5V5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M3 12C3 13.6557 4.34425 15 6 15C7.65575 15 9 13.6557 9 12C9 10.3443 7.65575 9 6 9C4.34425 9 3 10.3443 3 12H3"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15 19C15 20.6557 16.3443 22 18 22C19.6557 22 21 20.6557 21 19C21 17.3443 19.6557 16 18 16C16.3443 16 15 17.3443 15 19V19"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8.58984 13.51L15.4198 17.49M15.4098 6.50999L8.58984 10.49"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const SortIcon = createIcon(
  "SortIcon",
  <>
    <path
      d="M11 5H21M11 9H18M11 13H15M3 17L6 20L9 17M6 20V4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const StatisticsIcon = createIcon(
  "StatisticsIcon",
  <>
    <path
      d="M5 3H19C20.1038 3 21 3.89617 21 5V19C21 20.1038 20.1038 21 19 21H5C3.89617 21 3 20.1038 3 19V5C3 3.89617 3.89617 3 5 3V3"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M3 10H21M9 3V21"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const SuccessIcon = createIcon(
  "SuccessIcon",
  <>
    <path
      d="M2 12C2 17.5192 6.48085 22 12 22C17.5192 22 22 17.5192 22 12C22 6.48085 17.5192 2 12 2C6.48085 2 2 6.48085 2 12V12"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9 12L11 14L15 10"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const TimeSlotIcon = createIcon(
  "TimeSlotIcon",
  <>
    <path
      d="M8 2V6M16 2V6M3 10H21"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M5 4H19C20.1038 4 21 4.89617 21 6V20C21 21.1038 20.1038 22 19 22H5C3.89617 22 3 21.1038 3 20V6C3 4.89617 3.89617 4 5 4V4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7 14H17M7 18H12"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const TransactionIcon = createIcon(
  "TransactionIcon",
  <>
    <path
      d="M7 11L12 6L17 11M7 13L12 18L17 13"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const UploadIcon = createIcon(
  "UploadIcon",
  <>
    <path
      d="M21 15V19C21 20.1038 20.1038 21 19 21H5C3.89617 21 3 20.1038 3 19V15M17 8L12 3L7 8M12 3V15"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const VerifiedIcon = createIcon(
  "VerifiedIcon",
  <>
    <path
      d="M12 22C18 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22V22M9 12L11 14L15 10"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const VideoIcon = createIcon(
  "VideoIcon",
  <>
    <path
      d="M23 7L16 12L23 17V7V7"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M3 5H14C15.1038 5 16 5.89617 16 7V17C16 18.1038 15.1038 19 14 19H3C1.89617 19 1 18.1038 1 17V7C1 5.89617 1.89617 5 3 5V5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const ViewIcon = createIcon(
  "ViewIcon",
  <>
    <path
      d="M1 12C1 19 5 4 12 4L23 12C23 12 19 20 12 20L1 12V12"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9 12C9 13.6557 10.3443 15 12 15C13.6557 15 15 13.6557 15 12C15 10.3443 13.6557 9 12 9C10.3443 9 9 10.3443 9 12V12"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const WalletIcon = createIcon(
  "WalletIcon",
  <>
    <path
      d="M20 12V8H6C4.89617 8 4 7.10383 4 6C4 4.9 4.9 4 6 4H18V8"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M4 6V18C4 19.1 4.9 20 6 20H20V16"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16 11H19C20.1038 11 21 11.8962 21 13V13C21 14.1038 20.1038 15 19 15H16C14.8962 15 14 14.1038 14 13V13C14 11.8962 14.8962 11 16 11V11"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const WarningIcon = createIcon(
  "WarningIcon",
  <>
    <path
      d="M10.2898 3.85996L1.81978 18C1.46442 18.6154 1.4623 19.3731 1.8142 19.9905C2.16611 20.6079 2.81919 20.9921 3.52978 21H20.4698C21.1804 20.9921 21.8334 20.6079 22.1854 19.9905C22.5373 19.3731 22.5351 18.6154 22.1798 18L13.7098 3.85996C13.3472 3.26224 12.6989 2.89722 11.9998 2.89722C11.3007 2.89722 10.6523 3.26224 10.2898 3.85996V3.85996M11.9998 8.99996V13M11.9998 17H12.0098"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

/* ------------------------------------------------------------------ */
/*  Category groupings                                                */
/* ------------------------------------------------------------------ */

export const navigationIcons = [
  { name: "dashboard", icon: DashboardIcon },
  { name: "explore", icon: ExploreIcon },
  { name: "inspiration", icon: InspirationIcon },
  { name: "projects", icon: ProjectsIcon },
  { name: "messages", icon: MessagesIcon },
  { name: "consultations", icon: ConsultationsIcon },
  { name: "leads", icon: LeadsIcon },
  { name: "portfolio", icon: PortfolioIcon },
  { name: "analytics", icon: AnalyticsIcon },
  { name: "earnings", icon: EarningsIcon },
  { name: "reviews", icon: ReviewsIcon },
  { name: "settings", icon: SettingsIcon },
  { name: "notifications", icon: NotificationsIcon },
  { name: "search", icon: SearchIcon },
  { name: "profile", icon: ProfileIcon },
] as const;

export const actionIcons = [
  { name: "add", icon: AddIcon },
  { name: "edit", icon: EditIcon },
  { name: "delete", icon: DeleteIcon },
  { name: "upload", icon: UploadIcon },
  { name: "download", icon: DownloadIcon },
  { name: "share", icon: ShareIcon },
  { name: "save", icon: SaveIcon },
  { name: "like", icon: LikeIcon },
  { name: "bookmark", icon: BookmarkIcon },
  { name: "filter", icon: FilterIcon },
  { name: "sort", icon: SortIcon },
  { name: "refresh", icon: RefreshIcon },
  { name: "copy", icon: CopyIcon },
  { name: "view", icon: ViewIcon },
] as const;

export const interiorDesignIcons = [
  { name: "living-room", icon: LivingRoomIcon },
  { name: "bedroom", icon: BedroomIcon },
  { name: "kitchen", icon: KitchenIcon },
  { name: "bathroom", icon: BathroomIcon },
  { name: "office", icon: OfficeIcon },
  { name: "furniture", icon: FurnitureIcon },
  { name: "lighting", icon: LightingIcon },
  { name: "decor", icon: DecorIcon },
  { name: "floor-plan", icon: FloorPlanIcon },
  { name: "room-layout", icon: RoomLayoutIcon },
] as const;

export const consultationIcons = [
  { name: "phone", icon: PhoneIcon },
  { name: "video", icon: VideoIcon },
  { name: "in-person", icon: InPersonIcon },
  { name: "calendar", icon: CalendarIcon },
  { name: "clock", icon: ClockIcon },
  { name: "time-slot", icon: TimeSlotIcon },
  { name: "designer", icon: DesignerIcon },
  { name: "project", icon: ProjectIcon },
  { name: "bid", icon: BidIcon },
  { name: "contract", icon: ContractIcon },
  { name: "client", icon: ClientIcon },
  { name: "review", icon: ReviewIcon },
  { name: "rating-star", icon: RatingStarIcon },
] as const;

export const financialIcons = [
  { name: "payment", icon: PaymentIcon },
  { name: "invoice", icon: InvoiceIcon },
  { name: "wallet", icon: WalletIcon },
  { name: "credit-card", icon: CreditCardIcon },
  { name: "transaction", icon: TransactionIcon },
  { name: "revenue", icon: RevenueIcon },
  { name: "commission", icon: CommissionIcon },
  { name: "chat", icon: ChatIcon },
  { name: "message", icon: MessageIcon },
  { name: "attachment", icon: AttachmentIcon },
  { name: "image-upload", icon: ImageUploadIcon },
  { name: "file-upload", icon: FileUploadIcon },
  { name: "send", icon: SendIcon },
  { name: "reply", icon: ReplyIcon },
] as const;

export const statusIcons = [
  { name: "success", icon: SuccessIcon },
  { name: "error", icon: ErrorIcon },
  { name: "warning", icon: WarningIcon },
  { name: "info", icon: InfoIcon },
  { name: "completed", icon: CompletedIcon },
  { name: "verified", icon: VerifiedIcon },
  { name: "chart", icon: ChartIcon },
  { name: "pie-chart", icon: PieChartIcon },
  { name: "growth", icon: GrowthIcon },
  { name: "statistics", icon: StatisticsIcon },
] as const;

export const allIcons = [
  { name: "dashboard", icon: DashboardIcon },
  { name: "explore", icon: ExploreIcon },
  { name: "inspiration", icon: InspirationIcon },
  { name: "projects", icon: ProjectsIcon },
  { name: "messages", icon: MessagesIcon },
  { name: "consultations", icon: ConsultationsIcon },
  { name: "leads", icon: LeadsIcon },
  { name: "portfolio", icon: PortfolioIcon },
  { name: "analytics", icon: AnalyticsIcon },
  { name: "earnings", icon: EarningsIcon },
  { name: "reviews", icon: ReviewsIcon },
  { name: "settings", icon: SettingsIcon },
  { name: "notifications", icon: NotificationsIcon },
  { name: "search", icon: SearchIcon },
  { name: "profile", icon: ProfileIcon },
  { name: "add", icon: AddIcon },
  { name: "edit", icon: EditIcon },
  { name: "delete", icon: DeleteIcon },
  { name: "upload", icon: UploadIcon },
  { name: "download", icon: DownloadIcon },
  { name: "share", icon: ShareIcon },
  { name: "save", icon: SaveIcon },
  { name: "like", icon: LikeIcon },
  { name: "bookmark", icon: BookmarkIcon },
  { name: "filter", icon: FilterIcon },
  { name: "sort", icon: SortIcon },
  { name: "refresh", icon: RefreshIcon },
  { name: "copy", icon: CopyIcon },
  { name: "view", icon: ViewIcon },
  { name: "living-room", icon: LivingRoomIcon },
  { name: "bedroom", icon: BedroomIcon },
  { name: "kitchen", icon: KitchenIcon },
  { name: "bathroom", icon: BathroomIcon },
  { name: "office", icon: OfficeIcon },
  { name: "furniture", icon: FurnitureIcon },
  { name: "lighting", icon: LightingIcon },
  { name: "decor", icon: DecorIcon },
  { name: "floor-plan", icon: FloorPlanIcon },
  { name: "room-layout", icon: RoomLayoutIcon },
  { name: "phone", icon: PhoneIcon },
  { name: "video", icon: VideoIcon },
  { name: "in-person", icon: InPersonIcon },
  { name: "calendar", icon: CalendarIcon },
  { name: "clock", icon: ClockIcon },
  { name: "time-slot", icon: TimeSlotIcon },
  { name: "designer", icon: DesignerIcon },
  { name: "project", icon: ProjectIcon },
  { name: "bid", icon: BidIcon },
  { name: "contract", icon: ContractIcon },
  { name: "client", icon: ClientIcon },
  { name: "review", icon: ReviewIcon },
  { name: "rating-star", icon: RatingStarIcon },
  { name: "payment", icon: PaymentIcon },
  { name: "invoice", icon: InvoiceIcon },
  { name: "wallet", icon: WalletIcon },
  { name: "credit-card", icon: CreditCardIcon },
  { name: "transaction", icon: TransactionIcon },
  { name: "revenue", icon: RevenueIcon },
  { name: "commission", icon: CommissionIcon },
  { name: "chat", icon: ChatIcon },
  { name: "message", icon: MessageIcon },
  { name: "attachment", icon: AttachmentIcon },
  { name: "image-upload", icon: ImageUploadIcon },
  { name: "file-upload", icon: FileUploadIcon },
  { name: "send", icon: SendIcon },
  { name: "reply", icon: ReplyIcon },
  { name: "success", icon: SuccessIcon },
  { name: "error", icon: ErrorIcon },
  { name: "warning", icon: WarningIcon },
  { name: "info", icon: InfoIcon },
  { name: "completed", icon: CompletedIcon },
  { name: "verified", icon: VerifiedIcon },
  { name: "chart", icon: ChartIcon },
  { name: "pie-chart", icon: PieChartIcon },
  { name: "growth", icon: GrowthIcon },
  { name: "statistics", icon: StatisticsIcon },
] as const;
