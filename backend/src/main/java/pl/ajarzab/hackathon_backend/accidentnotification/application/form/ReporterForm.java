package pl.ajarzab.hackathon_backend.accidentnotification.application.form;

import lombok.Data;

@Data
public class ReporterForm {
    private String type;
    private String pesel;
    private IdentityDocumentForm identityDocument;
    private String firstName;
    private String lastName;
    private java.time.LocalDate dateOfBirth;
    private String phoneNumber;
    private AddressForm residenceAddress;
    private AddressForm lastPolishAddress;
    private CorrespondenceAddressForm correspondenceAddress;
}
