package pl.ajarzab.hackathon_backend.accidentnotification.application.dto;

import lombok.Builder;
import lombok.Value;

@Value
@Builder
public class ProceedingInfoDto {
    String authorityType;
    String authorityName;
    AddressDto authorityAddress;
    String caseNumber;
    String status;
}
