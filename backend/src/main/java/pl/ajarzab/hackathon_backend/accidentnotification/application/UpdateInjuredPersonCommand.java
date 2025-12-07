package pl.ajarzab.hackathon_backend.accidentnotification.application;

import lombok.Value;

@Value
public class UpdateInjuredPersonCommand {
    AccidentNotificationId accidentNotificationId;
    InjuredPersonForm injuredPerson;
}
