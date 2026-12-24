import { useStore } from "../../globalState/useStore";
import { serializeMapXml } from "./mapXmlUtils";

const generateMapXml = () => serializeMapXml(useStore.getState());
export { generateMapXml };
