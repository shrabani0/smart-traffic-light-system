if (isEmergencyVehicleApproaching) {
  output = "IMMEDIATE GREEN";
} else {
  switch (currentSignal) {
    case "RED":
      output = "STOP";
      break;
    case "YELLOW":
      output = "PREPARE TO STOP";
      break;
    case "GREEN":
      output = "GO";
      break;
    default:
      output = "INVALID SIGNAL";
  }
}
