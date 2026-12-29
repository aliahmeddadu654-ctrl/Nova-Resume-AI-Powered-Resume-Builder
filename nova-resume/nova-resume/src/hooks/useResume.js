import { useContext } from "react";
import { NovaContext } from "../context/NovaProvider";
export const useResume = () => useContext(NovaContext);
