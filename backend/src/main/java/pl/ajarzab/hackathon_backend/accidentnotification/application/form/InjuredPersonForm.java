package pl.ajarzab.hackathon_backend.accidentnotification.application.form;

import lombok.Data;

import java.time.LocalDate;

@Data
public class InjuredPersonForm {
    private String firstName;
    private String lastName;
    private String phoneNumber;
    private LocalDate dateOfBirth;
    private IdentityDocumentForm identityDocument;
    private String pesel;
    private AddressForm residenceAddress;
    private AddressForm lastPolishAddress;
    private CorrespondenceAddressForm correspondenceAddress;
}
