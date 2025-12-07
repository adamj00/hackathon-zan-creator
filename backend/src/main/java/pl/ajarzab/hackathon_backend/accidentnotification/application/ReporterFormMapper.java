package pl.ajarzab.hackathon_backend.accidentnotification.application;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.Reporter;
import pl.ajarzab.hackathon_backend.accidentnotification.domain.ReporterType;

public class ReporterFormMapper {
    public static Reporter toEntity(ReporterForm form) {
        if (form == null) return null;
        return Reporter.builder()
                .type(form.getType() != null ? ReporterType.valueOf(form.getType()) : null)
                .pesel(form.getPesel())
                .identityDocument(IdentityDocumentFormMapper.toEntity(form.getIdentityDocument()))
                .firstName(form.getFirstName())
                .lastName(form.getLastName())
                .dateOfBirth(form.getDateOfBirth())
                .phoneNumber(form.getPhoneNumber())
                .residenceAddress(AddressFormMapper.toEntity(form.getResidenceAddress()))
                .lastPolishAddress(AddressFormMapper.toEntity(form.getLastPolishAddress()))
                .correspondenceAddress(CorrespondenceAddressFormMapper.toEntity(form.getCorrespondenceAddress()))
                .build();
    }
}

