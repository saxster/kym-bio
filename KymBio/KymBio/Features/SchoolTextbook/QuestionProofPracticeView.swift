import SwiftUI
#if canImport(PencilKit)
import PencilKit
#endif

enum QuestionScaffoldStage: String, CaseIterable, Identifiable, Sendable {
    case independent = "independent"
    case faded = "faded"
    case workedExample = "worked_example"

    var id: String { rawValue }

    var title: String {
        switch self {
        case .independent: return "Try on your own"
        case .faded: return "Fill in the blanks"
        case .workedExample: return "Step-by-step example"
        }
    }
}

enum BiologyScratchpadStamp: String, CaseIterable, Identifiable, Sendable {
    case punnett2x2 = "punnett_2x2"
    case punnett4x4 = "punnett_4x4"
    case magnificationTriangle = "magnification_triangle"
    case resultsTable = "results_table"

    var id: String { rawValue }

    var title: String {
        switch self {
        case .punnett2x2: return "Punnett 2×2"
        case .punnett4x4: return "Dihybrid 4×4"
        case .magnificationTriangle: return "M = I ÷ A"
        case .resultsTable: return "Results table"
        }
    }

    var symbol: String {
        switch self {
        case .punnett2x2, .punnett4x4: return "square.grid.2x2"
        case .magnificationTriangle: return "triangle"
        case .resultsTable: return "tablecells"
        }
    }
}

struct ConfidenceRailControl: View {
    @Binding var selectedStop: LearnerConfidenceStop?
    let onDontKnowYet: () -> Void

    var body: some View {
        VStack(alignment: .leading, spacing: Spacing.xs) {
            HStack {
                Label("How sure are you before checking?", systemImage: "gauge.with.dots.needle.67percent")
                    .font(.kymaiaCaption.weight(.semibold))
                    .foregroundStyle(Color.kymaiaPrimary)
                Spacer()
                if let stop = selectedStop {
                    JournalChip("\(stop.displayLabel) · \(stop.shortCaption)", tone: stop.rawValue >= 70 ? .good : .neutral)
                }
            }

            HStack(spacing: Spacing.xs) {
                FlowLayout(spacing: Spacing.xs) {
                    ForEach(LearnerConfidenceStop.allCases) { stop in
                        Button {
                            selectedStop = stop
                        } label: {
                            Text(stop.displayLabel)
                        }
                        .buttonStyle(
                            JournalCapsuleButtonStyle(
                                prominence: selectedStop == stop ? .filled : .tinted,
                                size: .small
                            )
                        )
                        .accessibilityIdentifier("confidence-rail.stop.\(stop.rawValue)")
                    }
                }

                Spacer(minLength: Spacing.sm)

                Button {
                    selectedStop = .zero
                    onDontKnowYet()
                } label: {
                    Label("I don't know yet", systemImage: "hand.raised")
                }
                .buttonStyle(JournalCapsuleButtonStyle(prominence: .ghost, size: .small))
                .accessibilityIdentifier("confidence-rail.dont-know")
            }
        }
        .padding(Spacing.sm)
        .background(
            RoundedRectangle(cornerRadius: CornerRadius.small, style: .continuous)
                .fill(Color.kymaiaElevatedSurface)
        )
    }
}

struct ConfidenceRailBadge: View {
    let confidence: LearnerConfidenceStop?
    let isDontKnow: Bool
    let quadrant: ConfidenceVerdictQuadrant

    private var tone: JournalChip.Tone {
        switch quadrant {
        case .solidMastery: return .good
        case .fragileGuess: return .warn
        case .honestGap: return .neutral
        case .committedMisconception: return .warn
        }
    }

    var body: some View {
        HStack(spacing: Spacing.xs) {
            JournalChip(
                quadrant.badgeTitle,
                systemImage: isDontKnow ? "hand.raised.fill" : "gauge.with.dots.needle.67percent",
                tone: tone
            )
            if isDontKnow {
                JournalChip("Skipped guessing cleanly", tone: .neutral)
            } else if let stop = confidence {
                JournalChip("Pre-check confidence: \(stop.displayLabel)", tone: .neutral)
            }
        }
    }
}

struct QuestionProofPracticeView: View {
    @EnvironmentObject private var store: AppStore
    @Environment(\.dismiss) private var dismiss

    let question: SchoolScienceQuestion

    @State private var stage: QuestionScaffoldStage = .independent
    @State private var usedAssistanceThisAttempt = false
    @State private var attemptNumber: Int = 1
    @State private var answerText: String = ""
    @State private var fadedInput: String = ""
    @State private var selectedConfidence: LearnerConfidenceStop? = .moderate
    @State private var readingThinkingText: String = ""
    @State private var showReadingThinkingField: Bool = false
    @State private var activeTransferTwin: SchoolScienceTransferTwin? = nil
    @State private var evaluation: QuestionEvaluationResult? = nil
    @State private var showScratchpad: Bool = true
    @State private var selectedPaperStyle: JournalPaperStyle = .grid
    @State private var activeStamp: BiologyScratchpadStamp? = nil
    @State private var scratchpadStrokePoints: [[CGPoint]] = []
    @State private var activeScratchpadStroke: [CGPoint] = []
    @State private var consecutiveShakyCount: Int = 0
    @State private var showBreathingSheet: Bool = false
    @State private var safetySupportMessage: String? = nil
    @State private var activeHintRung: BioHintLadderRung? = nil
    @State private var fadedStepEvaluation: BioFadedStepEvaluation? = nil
    @State private var revealedFadedTerms: Bool = false
    @State private var showManipulativeSandbox: Bool = true

    var body: some View {
        JournalFocusPage(
            title: "Topic \(question.topicCode) · \(question.sourceBadgeTitle)",
            progress: .init(step: stageStepIndex, total: 3),
            closeLabel: "Close",
            close: { dismiss() }
        ) {
            headerSection
            if consecutiveShakyCount >= 2 {
                BiologyFrustrationInterventionBanner(
                    consecutiveShakyCount: consecutiveShakyCount,
                    onStepBackToWorkedExample: {
                        stage = .workedExample
                        usedAssistanceThisAttempt = true
                        consecutiveShakyCount = 0
                    },
                    onOpenBreathingSheet: {
                        showBreathingSheet = true
                    }
                )
            }
            promptSection
            readingThinkingSection
            scaffoldContentSection
            ConfidenceRailControl(
                selectedStop: $selectedConfidence,
                onDontKnowYet: {
                    submitDontKnowYet()
                }
            )
            scratchpadSection
            if let evaluation {
                evaluationSection(evaluation)
            }
        } actions: {
            HStack(spacing: Spacing.sm) {
                if usedAssistanceThisAttempt || evaluation != nil {
                    Button {
                        startFreshIndependentAttempt()
                    } label: {
                        Label("Start fresh independent attempt", systemImage: "arrow.counterclockwise")
                    }
                    .buttonStyle(JournalCapsuleButtonStyle(prominence: .tinted))
                    .accessibilityIdentifier("question-proof.fresh-attempt")
                }

                Button {
                    submitAttempt()
                } label: {
                    Label(
                        usedAssistanceThisAttempt ? "Check guided answer" : "Submit independent proof",
                        systemImage: "checkmark.seal.fill"
                    )
                }
                .buttonStyle(JournalCapsuleButtonStyle(prominence: .filled))
                .disabled(answerText.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty)
                .accessibilityIdentifier("question-proof.submit")
            }
        }
        .onChange(of: stage) { _, newStage in
            if newStage != .independent {
                usedAssistanceThisAttempt = true
            }
        }
        .sessionJournalSafetyAlert(message: $safetySupportMessage)
        .sheet(isPresented: $showBreathingSheet) {
            NavigationStack {
                ScrollView {
                    BiologyBreathingStudioView()
                        .padding(Spacing.md)
                }
                .background(Color.kymaiaBackground)
                .navigationTitle("Diaphragm & vagus reset")
                .toolbar {
                    ToolbarItem(placement: .confirmationAction) {
                        Button("Done") { showBreathingSheet = false }
                    }
                }
            }
        }
    }

    private var stageStepIndex: Int {
        switch stage {
        case .workedExample: return 1
        case .faded: return 2
        case .independent: return 3
        }
    }

    private var headerSection: some View {
        VStack(alignment: .leading, spacing: Spacing.sm) {
            HStack(spacing: Spacing.xs) {
                JournalChip(text: question.bookSection, tone: .accent)
                JournalChip(text: "\(question.commandWord) · \(question.marks) marks", tone: .neutral)
                Spacer()
                JournalChip(
                    text: usedAssistanceThisAttempt ? "Guided practice" : "Solo mode",
                    tone: usedAssistanceThisAttempt ? .warn : .good
                )
            }

            AdaptiveOptionPicker(
                "Support level",
                selection: $stage,
                options: QuestionScaffoldStage.allCases,
                titleForOption: \.title
            )
            .accessibilityIdentifier("question-proof.stage-picker")
        }
    }

    private var promptSection: some View {
        VStack(alignment: .leading, spacing: Spacing.xs) {
            HStack {
                Text(activeTransferTwin != nil ? "Follow-Up Question (New Scenario)" : "Question")
                    .font(.kymaiaCaption.weight(.semibold))
                    .foregroundStyle(Color.kymaiaMutedInk)
                if let twin = activeTransferTwin {
                    JournalChip(twin.transferContextTitle, systemImage: "arrow.triangle.branch", tone: .good)
                }
                Spacer()
            }
            Text(activeTransferTwin?.prompt ?? question.prompt)
                .font(.kymaiaQuestion)
                .foregroundStyle(Color.kymaiaInk)
        }
    }

    private var readingThinkingSection: some View {
        VStack(alignment: .leading, spacing: Spacing.xs) {
            HStack {
                Button {
                    showReadingThinkingField.toggle()
                } label: {
                    Label(
                        showReadingThinkingField ? "Hide your first thought" : "Jot your first thought before checking",
                        systemImage: "brain.head.profile"
                    )
                }
                .buttonStyle(JournalCapsuleButtonStyle(prominence: .ghost, size: .small))
                .accessibilityIdentifier("question-proof.toggle-reading-thinking")

                Spacer()
                if showReadingThinkingField {
                    VoiceDictationButton(text: $readingThinkingText, label: "Speak thought")
                }
            }

            if showReadingThinkingField {
                TextField(
                    "Jot your initial hunch or step-by-step idea before opening hints…",
                    text: $readingThinkingText
                )
                .learnerTextInput(.retrieval)
                .textFieldStyle(.roundedBorder)
                .accessibilityIdentifier("question-proof.reading-thinking-input")
            }
        }
    }

    @ViewBuilder
    private var scaffoldContentSection: some View {
        switch stage {
        case .workedExample:
            VStack(alignment: .leading, spacing: Spacing.sm) {
                Label("Step-by-step example (viewing this marks the current try as guided)", systemImage: "lightbulb.fill")
                    .font(.kymaiaCaption.weight(.semibold))
                    .foregroundStyle(Color.kymaiaPrimary)
                Text(question.workedExample)
                    .font(.kymaiaSerifProse)
                    .foregroundStyle(Color.kymaiaInk)
                    .padding(Spacing.md)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .background(
                        RoundedRectangle(cornerRadius: CornerRadius.small, style: .continuous)
                            .fill(Color.kymaiaElevatedSurface)
                    )
                if let board = BioBoardsCatalog.shared.boards(forChapter: question.linkedChapter).first(where: { $0.kind == .example }) {
                    BookKitBoardDisclosure(
                        board: board,
                        boardsRootURL: BioBoardsCatalog.boardsRootURL,
                        chapterInvariant: question.workedExample
                    )
                }
                answerComposer(label: "Practise writing the explanation in your own words")
            }

        case .faded:
            VStack(alignment: .leading, spacing: Spacing.sm) {
                Label("Fill in the blanks (type the missing scientific terms without peeking)", systemImage: "square.and.pencil")
                    .font(.kymaiaCaption.weight(.semibold))
                    .foregroundStyle(Color.kymaiaPrimary)
                Text(question.fadedPrompt)
                    .font(.kymaiaSerifProse)
                    .foregroundStyle(Color.kymaiaInk)
                    .padding(Spacing.md)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .background(
                        RoundedRectangle(cornerRadius: CornerRadius.small, style: .continuous)
                            .fill(Color.kymaiaElevatedSurface)
                    )

                BookKitTypingHintsBar(subject: .biology, expectedText: "\(question.fadedAnswer) \(question.modelAnswer)")

                HStack(spacing: Spacing.sm) {
                    TextField("Type the missing terms separated by commas or semicolons…", text: $fadedInput)
                        .learnerTextInput(.retrieval)
                        .textFieldStyle(.roundedBorder)
                        .accessibilityIdentifier("question-proof.faded-input")

                    Button("Check Blanks") {
                        fadedStepEvaluation = SocraticBioStepEvaluator.evaluateFadedStep(
                            learnerInput: fadedInput,
                            expectedFadedAnswer: question.fadedAnswer,
                            markSchemeKeywords: question.markSchemeKeywords
                        )
                    }
                    .buttonStyle(JournalCapsuleButtonStyle(prominence: .filled, size: .small))
                    .accessibilityIdentifier("question-proof.faded-check")

                    Button(revealedFadedTerms ? "Hide Terms" : "Show Terms (Guided)") {
                        revealedFadedTerms.toggle()
                        if revealedFadedTerms {
                            usedAssistanceThisAttempt = true
                        }
                    }
                    .buttonStyle(JournalCapsuleButtonStyle(prominence: .ghost, size: .small))
                    .accessibilityIdentifier("question-proof.faded-reveal")
                }

                if let stepEval = fadedStepEvaluation {
                    Text(stepEval.socraticFeedback)
                        .font(.kymaiaCaption.weight(.semibold))
                        .foregroundStyle(stepEval.isComplete ? Color.kymaiaSuccess : Color.kymaiaWarning)
                }

                if revealedFadedTerms {
                    Text("Missing terms: \(question.fadedAnswer)")
                        .font(.kymaiaCaption)
                        .foregroundStyle(Color.kymaiaMutedInk)
                }

                answerComposer(label: "Write out the complete answer")
            }

        case .independent:
            VStack(alignment: .leading, spacing: Spacing.md) {
                meteredHintLadderSection

                HStack {
                    Label("Interactive Biology Explorer", systemImage: "slider.horizontal.3")
                        .font(.kymaiaCaption.weight(.semibold))
                        .foregroundStyle(Color.kymaiaPrimary)
                    Spacer()
                    Button(showManipulativeSandbox ? "Hide Explorer" : "Open Explorer") {
                        showManipulativeSandbox.toggle()
                    }
                    .buttonStyle(JournalCapsuleButtonStyle(prominence: .ghost, size: .small))
                }

                if showManipulativeSandbox {
                    BioManipulativeSandboxCard(spec: BioManipulativeEngine.spec(for: question)) { stampedReadout in
                        if answerText.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
                            answerText = "[Explorer readout: \(stampedReadout)]\n"
                        } else {
                            answerText += "\n[Explorer readout: \(stampedReadout)]"
                        }
                    }
                }

                answerComposer(
                    label: usedAssistanceThisAttempt
                        ? "Your answer (currently marked as guided — tap 'Start fresh solo attempt' below to answer on your own)"
                        : "Your answer (autocorrect and AI rewriting are turned off so the words are yours)"
                )
            }
        }
    }

    private var meteredHintLadderSection: some View {
        VStack(alignment: .leading, spacing: Spacing.xs) {
            HStack {
                Label("Step-by-Step Hints (Hints 1–3 keep Solo credit; Step Guides switch to Guided)", systemImage: "ladder")
                    .font(.kymaiaCaption.weight(.semibold))
                    .foregroundStyle(Color.kymaiaMutedInk)
                Spacer()
            }
            FlowLayout(spacing: Spacing.xs) {
                ForEach(BioHintLadderRung.allCases) { rung in
                    Button(rung.badgeTitle) {
                        activeHintRung = rung
                        if !rung.preservesIndependentProof {
                            usedAssistanceThisAttempt = true
                        }
                    }
                    .buttonStyle(
                        JournalCapsuleButtonStyle(
                            prominence: activeHintRung == rung ? .filled : (rung.preservesIndependentProof ? .tinted : .ghost),
                            size: .small
                        )
                    )
                    .accessibilityIdentifier("question-proof.hint-rung.\(rung.rawValue)")
                }
            }
            if let rung = activeHintRung {
                Text(BioMeteredHintLadderEngine.hintText(for: rung, question: question))
                    .font(.kymaiaCaption)
                    .foregroundStyle(rung.preservesIndependentProof ? Color.kymaiaPrimaryStrong : Color.kymaiaWarning)
                    .padding(Spacing.sm)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .background(
                        RoundedRectangle(cornerRadius: CornerRadius.small, style: .continuous)
                            .fill(Color.kymaiaElevatedSurface)
                    )
            }
        }
    }

    private func answerComposer(label: String) -> some View {
        VStack(alignment: .leading, spacing: Spacing.xs) {
            HStack {
                Text(label)
                    .font(.kymaiaCaption.weight(.semibold))
                    .foregroundStyle(Color.kymaiaMutedInk)
                Spacer()
                VoiceDictationButton(text: $answerText, label: "Speak answer")
            }
            WritingTextEditor(text: $answerText, serif: true)
                .learnerTextInput(.retrieval)
                .frame(minHeight: 130)
                .padding(Spacing.sm)
                .background(
                    RoundedRectangle(cornerRadius: CornerRadius.small, style: .continuous)
                        .fill(Color.kymaiaElevatedSurface)
                )
                .overlay(
                    RoundedRectangle(cornerRadius: CornerRadius.small, style: .continuous)
                        .strokeBorder(Color.kymaiaControlBorder, lineWidth: 1)
                )
                .accessibilityLabel("Your biology answer")
                .accessibilityIdentifier("question-proof.answer-input")
        }
    }

    // MARK: - Apple Pencil Biology Scratchpad

    private var scratchpadSection: some View {
        VStack(alignment: .leading, spacing: Spacing.sm) {
            HStack {
                Label("Apple Pencil working & diagram scratchpad (Attempt #\(attemptNumber))", systemImage: "pencil.and.outline")
                    .font(.kymaiaCaption.weight(.semibold))
                    .foregroundStyle(Color.kymaiaInk)
                Spacer()
                Button(showScratchpad ? "Hide paper" : "Show paper") {
                    showScratchpad.toggle()
                }
                .buttonStyle(JournalCapsuleButtonStyle(prominence: .ghost, size: .small))
                .accessibilityIdentifier("question-proof.toggle-scratchpad")
            }

            if showScratchpad {
                FlowLayout(spacing: Spacing.xs) {
                    ForEach(BiologyScratchpadStamp.allCases) { stamp in
                        Button {
                            activeStamp = (activeStamp == stamp) ? nil : stamp
                        } label: {
                            Label(stamp.title, systemImage: stamp.symbol)
                        }
                        .buttonStyle(
                            JournalCapsuleButtonStyle(
                                prominence: activeStamp == stamp ? .filled : .tinted,
                                size: .small
                            )
                        )
                        .accessibilityIdentifier("scratchpad.stamp.\(stamp.rawValue)")
                    }

                    Button {
                        scratchpadStrokePoints.removeAll()
                        activeScratchpadStroke.removeAll()
                        activeStamp = nil
                        persistCurrentScratchpad()
                    } label: {
                        Label("Clear ink", systemImage: "trash")
                    }
                    .buttonStyle(JournalCapsuleButtonStyle(prominence: .ghost, size: .small))
                    .accessibilityIdentifier("scratchpad.clear")
                }

                JournalPaperSheet(style: selectedPaperStyle, minHeight: 220) {
                    ZStack(alignment: .topLeading) {
                        if let stamp = activeStamp {
                            stampOverlayView(stamp)
                                .padding(Spacing.md)
                        }

                        JournalInkCanvasView(
                            strokes: $scratchpadStrokePoints,
                            activeStroke: $activeScratchpadStroke,
                            strokeColor: Color.kymaiaInk,
                            lineWidth: 2.5,
                            onStrokesCommitted: { _, _ in
                                persistCurrentScratchpad()
                            },
                            onTextConverted: { recognized in
                                if answerText.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
                                    answerText = recognized
                                } else {
                                    answerText += "\n" + recognized
                                }
                            }
                        )
                        .frame(minHeight: 220)
                        .accessibilityLabel("Biology working paper canvas")
                        .accessibilityIdentifier("question-proof.scratchpad-canvas")
                    }
                }
            }
        }
        .onAppear {
            loadScratchpadForCurrentAttempt()
        }
        .onChange(of: question.id) { _, _ in
            loadScratchpadForCurrentAttempt()
        }
    }

    @ViewBuilder
    private func stampOverlayView(_ stamp: BiologyScratchpadStamp) -> some View {
        switch stamp {
        case .punnett2x2:
            VStack(alignment: .leading, spacing: 4) {
                Text("Punnett Square (2×2 Monohybrid)")
                    .font(.kymaiaCaption.weight(.semibold))
                    .foregroundStyle(Color.kymaiaPrimary)
                Grid(horizontalSpacing: 1, verticalSpacing: 1) {
                    GridRow {
                        Text("Gametes").frame(width: 68, height: 34)
                        Text("A").frame(width: 68, height: 34)
                        Text("a").frame(width: 68, height: 34)
                    }
                    GridRow {
                        Text("A").frame(width: 68, height: 34)
                        Rectangle().strokeBorder(Color.kymaiaPrimary, lineWidth: 1).frame(width: 68, height: 34)
                        Rectangle().strokeBorder(Color.kymaiaPrimary, lineWidth: 1).frame(width: 68, height: 34)
                    }
                    GridRow {
                        Text("a").frame(width: 68, height: 34)
                        Rectangle().strokeBorder(Color.kymaiaPrimary, lineWidth: 1).frame(width: 68, height: 34)
                        Rectangle().strokeBorder(Color.kymaiaPrimary, lineWidth: 1).frame(width: 68, height: 34)
                    }
                }
                .font(.kymaiaMonospaced)
            }
        case .punnett4x4:
            VStack(alignment: .leading, spacing: 4) {
                Text("Dihybrid Cross (4×4 Grid — 9:3:3:1)")
                    .font(.kymaiaCaption.weight(.semibold))
                    .foregroundStyle(Color.kymaiaPrimary)
                Grid(horizontalSpacing: 2, verticalSpacing: 2) {
                    ForEach(0..<4, id: \.self) { _ in
                        GridRow {
                            ForEach(0..<4, id: \.self) { _ in
                                Rectangle()
                                    .strokeBorder(Color.kymaiaPrimary.opacity(0.6), lineWidth: 1)
                                    .frame(width: 48, height: 32)
                            }
                        }
                    }
                }
            }
        case .magnificationTriangle:
            VStack(alignment: .leading, spacing: 4) {
                Text("Magnification Formula Triangle: M = I ÷ A  (1 mm = 1,000 µm)")
                    .font(.kymaiaCaption.weight(.semibold))
                    .foregroundStyle(Color.kymaiaPrimary)
                HStack(spacing: Spacing.md) {
                    Text("I (Image size)")
                        .padding(Spacing.xs)
                        .overlay(RoundedRectangle(cornerRadius: CornerRadius.small).stroke(Color.kymaiaPrimary))
                    Text("÷")
                    Text("A (Actual size) × M (Magnification)")
                        .padding(Spacing.xs)
                        .overlay(RoundedRectangle(cornerRadius: CornerRadius.small).stroke(Color.kymaiaPrimary))
                }
                .font(.kymaiaMonospaced)
            }
        case .resultsTable:
            VStack(alignment: .leading, spacing: 4) {
                Text("Scientific Enquiry Table")
                    .font(.kymaiaCaption.weight(.semibold))
                    .foregroundStyle(Color.kymaiaPrimary)
                HStack(spacing: 0) {
                    Text("Independent var (unit)")
                        .padding(6)
                        .frame(maxWidth: .infinity)
                        .border(Color.kymaiaPrimary.opacity(0.6))
                    Text("Trial 1")
                        .padding(6)
                        .frame(width: 72)
                        .border(Color.kymaiaPrimary.opacity(0.6))
                    Text("Trial 2")
                        .padding(6)
                        .frame(width: 72)
                        .border(Color.kymaiaPrimary.opacity(0.6))
                    Text("Mean")
                        .padding(6)
                        .frame(width: 72)
                        .border(Color.kymaiaPrimary.opacity(0.6))
                }
                .font(.kymaiaCaption)
            }
        }
    }

    private func evaluationSection(_ eval: QuestionEvaluationResult) -> some View {
        QuietPanel {
            HStack {
                JournalChip(
                    text: eval.resultingProofLevel.displayTitle,
                    tone: eval.resultingProofLevel.isIndependentProof ? .good : .warn
                )
                if eval.usedTransferTwin {
                    JournalChip("New Scenario", systemImage: "arrow.triangle.branch", tone: .good)
                }
                Text("\(eval.matchedKeywords.count) of \(question.markSchemeKeywords.count) mark-scheme ideas matched")
                    .font(.kymaiaCaption.monospacedDigit())
                    .foregroundStyle(Color.kymaiaMutedInk)
            }

            ConfidenceRailBadge(
                confidence: eval.confidence,
                isDontKnow: eval.isDontKnow,
                quadrant: eval.quadrant
            )

            Text(eval.quadrant.coachingDirective)
                .font(.kymaiaCaption)
                .foregroundStyle(Color.kymaiaSecondaryInk)

            Text(eval.feedbackSummary)
                .font(.kymaiaBody)
                .foregroundStyle(Color.kymaiaInk)

            if !eval.matchedKeywords.isEmpty {
                Text("Included: \(eval.matchedKeywords.joined(separator: ", "))")
                    .font(.kymaiaCaption)
                    .foregroundStyle(Color.kymaiaSuccess)
            }
            if !eval.missingKeywords.isEmpty {
                Text("Still to include: \(eval.missingKeywords.joined(separator: ", "))")
                    .font(.kymaiaCaption)
                    .foregroundStyle(Color.kymaiaWarning)
            }

            Divider()
            Text(activeTransferTwin != nil ? "Cambridge model answer (New Scenario)" : "Cambridge model answer")
                .font(.kymaiaCaption.weight(.semibold))
                .foregroundStyle(Color.kymaiaMutedInk)
            Text(activeTransferTwin?.modelAnswer ?? question.modelAnswer)
                .font(.kymaiaSerifProse)
                .foregroundStyle(Color.kymaiaInk)
        }
    }

    private func submitDontKnowYet() {
        persistCurrentScratchpad()
        stage = .workedExample
        usedAssistanceThisAttempt = true
        let result = store.submitQuestionAttempt(
            question: question,
            answerText: answerText,
            usedAssistance: true,
            confidence: .zero,
            isDontKnow: true,
            readingThinkingText: readingThinkingText,
            usedTransferTwin: activeTransferTwin != nil
        )
        evaluation = result
    }

    private func submitAttempt() {
        let safetyService = SafetyEscalationService()
        if let concern = safetyService.scan(answerText) {
            safetySupportMessage = safetyService.supportiveResponse(for: concern)
            safetyService.escalate(concern, channel: "question_proof")
            return
        }

        persistCurrentScratchpad()
        let result = store.submitQuestionAttempt(
            question: question,
            answerText: answerText,
            usedAssistance: usedAssistanceThisAttempt,
            confidence: selectedConfidence,
            isDontKnow: false,
            readingThinkingText: readingThinkingText,
            usedTransferTwin: activeTransferTwin != nil
        )
        evaluation = result
        if !result.isPass {
            consecutiveShakyCount += 1
        } else {
            consecutiveShakyCount = 0
        }
        // Revealing the model answer after submission counts as assistance if she edits the same attempt
        usedAssistanceThisAttempt = true
    }

    private func startFreshIndependentAttempt() {
        let hadAssistanceOrEvaluation = usedAssistanceThisAttempt || evaluation != nil
        attemptNumber += 1
        stage = .independent
        usedAssistanceThisAttempt = false
        answerText = ""
        fadedInput = ""
        fadedStepEvaluation = nil
        revealedFadedTerms = false
        activeHintRung = nil
        evaluation = nil
        selectedConfidence = .moderate
        if hadAssistanceOrEvaluation {
            activeTransferTwin = TransferTwinCatalog.twin(for: question)
        }
        scratchpadStrokePoints.removeAll()
        activeScratchpadStroke.removeAll()
        activeStamp = nil
        loadScratchpadForCurrentAttempt()
    }

    private func loadScratchpadForCurrentAttempt() {
        if let existing = store.fetchScratchpad(questionId: question.id, attemptNumber: attemptNumber) {
            scratchpadStrokePoints = JournalInkDrawingCodec.decode(data: existing.drawingData)
            if let style = JournalPaperStyle(rawValue: existing.paperStyle) {
                selectedPaperStyle = style
            }
            if let stampRaw = existing.stampKind, let stamp = BiologyScratchpadStamp(rawValue: stampRaw) {
                activeStamp = stamp
            }
        } else {
            scratchpadStrokePoints.removeAll()
        }
        activeScratchpadStroke.removeAll()
    }

    private func persistCurrentScratchpad() {
        let nonEmptyStrokes = scratchpadStrokePoints.filter { !$0.isEmpty }
        let encoded = JournalInkDrawingCodec.encode(strokes: nonEmptyStrokes) ?? Data()
        store.saveScratchpad(
            questionId: question.id,
            attemptNumber: attemptNumber,
            paperStyle: selectedPaperStyle.rawValue,
            stampKind: activeStamp?.rawValue,
            drawingData: encoded,
            previewPNGData: Data(),
            strokeCount: nonEmptyStrokes.count
        )
    }
}
