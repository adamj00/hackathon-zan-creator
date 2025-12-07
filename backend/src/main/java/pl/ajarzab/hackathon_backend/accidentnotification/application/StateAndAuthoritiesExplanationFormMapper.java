package pl.ajarzab.hackathon_backend.accidentnotification.application;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.*;

import java.util.ArrayList;
import java.util.stream.Collectors;

public class StateAndAuthoritiesExplanationFormMapper {

    public static void updateExplanation(AccidentExplanation explanation, StateAndAuthoritiesExplanationForm form) {
        if (explanation == null || form == null) {
            return;
        }

        // Intoxication
        IntoxicationExplanation intoxication = IntoxicationExplanation.builder()
            .wasIntoxicated(form.getWasIntoxicated())
            .wasUnderInfluence(form.getWasUnderInfluence())
            .wasTested(form.getWasTested())
            .whoTested(form.getWhoTested())
            .build();
        explanation.setIntoxication(intoxication);

        // Authority Proceedings
        if (explanation.getAuthorityProceedings() == null) {
            explanation.setAuthorityProceedings(new ArrayList<>());
        }
        explanation.getAuthorityProceedings().clear();

        if (Boolean.TRUE.equals(form.getAuthoritiesInvolved()) && form.getAuthorityProceedings() != null) {
            var proceedings = form.getAuthorityProceedings().stream()
                .map(p -> AuthorityProceeding.builder()
                    .authorityType(p.getAuthorityType())
                    .authorityName(p.getAuthorityName())
                    .authorityAddress(p.getAuthorityAddress() != null
                        ? AddressFormMapper.toEntity(p.getAuthorityAddress())
                        : null)
                    .caseNumber(p.getCaseNumber())
                    .status(p.getStatus())
                    .explanation(explanation)
                    .build())
                .collect(Collectors.toList());
            explanation.getAuthorityProceedings().addAll(proceedings);
        }
    }
}

