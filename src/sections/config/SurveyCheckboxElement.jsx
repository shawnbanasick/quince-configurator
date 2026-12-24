import React from "react";
import SurveyChoiceElement from "./SurveyChoiceElement";

export default function SurveyCheckboxElement(props) {
  return <SurveyChoiceElement {...props} multiple />;
}
