package pl.ajarzab.hackathon_backend.accidentnotification.application;

import lombok.Value;

@Value
public class AddOrUpdateWitnessCommand {
    AccidentNotificationId accidentNotificationId;
    WitnessForm witness;
}
