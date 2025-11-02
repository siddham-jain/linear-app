export function ViewsIcon({ className }: { className?: string }) {
   return (
      <svg
         width="80"
         height="80"
         viewBox="0 0 80 80"
         fill="none"
         xmlns="http://www.w3.org/2000/svg"
         className={className}
      >
         {/* Bottom layer - most faded */}
         <rect
            x="28"
            y="46"
            width="30"
            height="3"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
            opacity="0.25"
         />

         {/* Middle-bottom layer */}
         <path
            d="M24 38 L24 44 C24 44.5523 24.4477 45 25 45 L55 45 C55.5523 45 56 44.5523 56 44 L56 38 C56 37.4477 55.5523 37 55 37 L25 37 C24.4477 37 24 37.4477 24 38 Z"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
            opacity="0.4"
         />

         {/* Middle-top layer */}
         <path
            d="M20 29 L20 38 C20 38.5523 20.4477 39 21 39 L59 39 C59.5523 39 60 38.5523 60 38 L60 29 C60 28.4477 59.5523 28 59 28 L21 28 C20.4477 28 20 28.4477 20 29 Z"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
            opacity="0.6"
         />

         {/* Top layer with corner fold */}
         <g opacity="0.8">
            <path
               d="M16 20 L16 32 C16 32.5523 16.4477 33 17 33 L63 33 C63.5523 33 64 32.5523 64 32 L64 20 C64 19.4477 63.5523 19 63 19 L52 19 L52 15 L52 15 C52 14.4477 52.4477 14 53 14 L63 14 C63.5523 14 64 14.4477 64 15 L64 20"
               stroke="currentColor"
               strokeWidth="1.5"
               fill="none"
            />
         </g>
      </svg>
   );
}
