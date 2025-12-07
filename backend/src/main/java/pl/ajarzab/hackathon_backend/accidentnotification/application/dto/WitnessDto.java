package pl.ajarzab.hackathon_backend.accidentnotification.application.dto;

import lombok.Builder;
import lombok.Value;

@Value
@Builder
public class WitnessDto {
    String firstName;
    String lastName;
    String phoneNumber;
}

