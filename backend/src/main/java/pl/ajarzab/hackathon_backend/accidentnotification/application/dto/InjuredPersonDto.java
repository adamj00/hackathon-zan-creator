package pl.ajarzab.hackathon_backend.accidentnotification.application.dto;

import lombok.Builder;
import lombok.Value;

@Value
@Builder
public class InjuredPersonDto {
    String firstName;
    String lastName;
    String phoneNumber;
    String pesel;
    String dateOfBirth;
    AddressDto residenceAddress;
    AddressDto lastPolishAddress;
    CorrespondenceAddressDto correspondenceAddress;
    IdentityDocumentDto identityDocument;
    boolean lastPolishAddressSameAsResidenceAddress;
    boolean correspondenceAddressSameAsResidenceAddress;
}

