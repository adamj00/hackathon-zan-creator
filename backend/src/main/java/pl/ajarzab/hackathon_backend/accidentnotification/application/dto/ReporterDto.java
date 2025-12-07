package pl.ajarzab.hackathon_backend.accidentnotification.application.dto;

import lombok.Builder;
import lombok.Value;

@Value
@Builder
public class ReporterDto {
    String type;
    String pesel;
    IdentityDocumentDto identityDocument;
    String firstName;
    String lastName;
    String dateOfBirth;
    String phoneNumber;
    AddressDto residenceAddress;
    AddressDto lastPolishAddress;
    CorrespondenceAddressDto correspondenceAddress;
}
