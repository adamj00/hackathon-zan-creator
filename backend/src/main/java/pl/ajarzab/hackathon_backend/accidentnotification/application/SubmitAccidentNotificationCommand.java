package pl.ajarzab.hackathon_backend.accidentnotification.application;

import lombok.Value;

@Value
public class SubmitAccidentNotificationCommand {
    AccidentNotificationId accidentNotificationId;
}

