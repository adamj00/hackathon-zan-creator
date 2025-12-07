package pl.ajarzab.hackathon_backend.accidentnotification.application;

import lombok.Value;
import pl.ajarzab.hackathon_backend.accidentnotification.domain.MachineInvolved;

@Value
public class AddOrUpdateMachineCommand {
    AccidentNotificationId accidentNotificationId;
    MachineInvolved machine;
}

