package pl.ajarzab.hackathon_backend.accidentnotification.application.dto;

import lombok.Builder;
import lombok.Value;

@Value
@Builder
public class CorrespondenceAddressDto {
    String type; // STANDARD, PO_BOX, POSTE_RESTANTE
    AddressDto standardAddress;
    String posteRestanteOfficeName;
    String poBoxNumber;
}
