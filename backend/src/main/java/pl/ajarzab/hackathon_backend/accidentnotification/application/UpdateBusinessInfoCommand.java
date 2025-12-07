package pl.ajarzab.hackathon_backend.accidentnotification.application;

import lombok.Value;

@Value
public class UpdateBusinessInfoCommand {
    AccidentNotificationId accidentNotificationId;
    BusinessInfoForm businessInfo;
}
