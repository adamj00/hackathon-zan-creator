package pl.ajarzab.hackathon_backend.accidentnotification.application;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.AccidentExplanation;
import pl.ajarzab.hackathon_backend.accidentnotification.domain.MachineExplanation;
import pl.ajarzab.hackathon_backend.accidentnotification.domain.ProtectiveMeasuresExplanation;
import pl.ajarzab.hackathon_backend.accidentnotification.domain.WorkAndCourseExplanation;

public class WorkAndCourseExplanationFormMapper {
    public static void updateExplanation(AccidentExplanation explanation, WorkAndCourseExplanationForm form) {
        if (explanation == null || form == null) {
            return;
        }
        // WorkAndCourse
        WorkAndCourseExplanation workAndCourse = WorkAndCourseExplanation.builder()
                .activitiesBeforeAccident(form.getActivitiesBeforeAccident())
                .sequenceOfEvents(form.getSequenceOfEvents())
                .circumstancesDescription(form.getCircumstancesDescription())
                .causeDescription(form.getCauseDescription())
                .build();
        explanation.setWorkAndCourse(workAndCourse);

        // Machine
        MachineExplanation machine = getMachineExplanation(explanation, form);
        explanation.setMachine(machine);

        // Protective Measures
        ProtectiveMeasuresExplanation protective = ProtectiveMeasuresExplanation.builder()
                .usedProtectiveMeasures(form.getUsedProtectiveMeasures())
                .protectiveMeasures(form.getProtectiveMeasures())
                .protectiveMeasuresFunctional(form.getProtectiveMeasuresFunctional())
                .build();
        explanation.setProtectiveMeasures(protective);
    }

    private static MachineExplanation getMachineExplanation(AccidentExplanation explanation, WorkAndCourseExplanationForm form) {
        MachineExplanation machine = explanation.getMachine();
        if (machine == null) {
            machine = new MachineExplanation();
        }
        machine.setUsedMachine(form.getUsedMachine());
        if (Boolean.TRUE.equals(form.getUsedMachine()) && form.getMachine() != null) {
            WorkAndCourseExplanationForm.MachineDataForm m = form.getMachine();
            machine.setName(m.getName());
            machine.setType(m.getType());
            machine.setProductionDate(m.getProductionDate());
            machine.setWorkingProperly(m.getWorkingProperly());
            machine.setUsedAccordingToManual(m.getUsedAccordingToManual());
            machine.setHasCertificate(m.getHasCertificate());
            machine.setRegisteredAsFixedAsset(m.getRegisteredAsFixedAsset());
            machine.setUsageDescription(m.getUsageDescription());
        }
        return machine;
    }
}
