package pl.ajarzab.hackathon_backend.accidentnotification.application;

import lombok.Value;

@Value
public class UpdateMachineCommand {
    AccidentNotificationId accidentNotificationId;
    MachineInvolvedForm machine;
}
