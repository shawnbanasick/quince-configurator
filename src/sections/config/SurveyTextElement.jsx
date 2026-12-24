import React from "react";
import SurveyTextInput from "./SurveyTextInput";

export default function SurveyTextElement(props) {
  return <SurveyTextInput {...props} multiline={false} />;
}
