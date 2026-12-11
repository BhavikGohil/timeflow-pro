// "use client";

// import { useEffect, useState } from "react";

// export function useActiveTimerDuration(
//   initialSeconds: number,
//   running: boolean,
// ) {
//   const [offset, setOffset] = useState(0);

//   useEffect(() => {
//     // Reset offset whenever the server value changes
//     setOffset(0);

//     if (!running) {
//       return;
//     }

//     const interval = setInterval(() => {
//       setOffset((value) => value + 1);
//     }, 1000);

//     return () => clearInterval(interval);
//   }, [initialSeconds, running]);

//   return initialSeconds + offset;
// }