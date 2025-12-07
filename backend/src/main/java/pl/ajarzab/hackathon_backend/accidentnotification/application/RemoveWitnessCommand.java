package pl.ajarzab.hackathon_backend.accidentnotification.application;

import lombok.Value;

@Value
public class RemoveWitnessCommand {
    AccidentNotificationId accidentNotificationId;
    String firstName;
    String lastName;
}

