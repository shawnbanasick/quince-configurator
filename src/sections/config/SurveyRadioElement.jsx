import React from "react";
import SurveyChoiceElement from "./SurveyChoiceElement";

export default function SurveyRadioElement(props) {
  return <SurveyChoiceElement {...props} multiple={false} />;
}
