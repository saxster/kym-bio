import SwiftUI

enum BiologyChapterScope: String, CaseIterable, Identifiable, Sendable {
    case all = "All 16"
    case cambridgeSpine = "Cambridge 8 Biology Spine"
    case beyondSchool = "Beyond School"

    var id: String { rawValue }
}

enum LivingWorldPresentationMode: String, CaseIterable, Identifiable, Sendable {
    case interactiveBeats = "interactive_beats"
    case nativeJournal = "native_journal"
    case interactiveWebBook = "interactive_web_book"

    var id: String { rawValue }

    var title: String {
        switch self {
        case .interactiveBeats: return "Step-by-Step Guide"
        case .nativeJournal: return "Chapter Summary & Notes"
        case .interactiveWebBook: return "Full Illustrated Book & 3D Stage"
        }
    }
}

struct LivingWorldHomeView: View {
    @EnvironmentObject private var store: AppStore
    @Environment(\.horizontalSizeClass) private var horizontalSizeClass
    @Environment(\.standardTheme) private var theme
    @StateObject private var audioNarrator = ChapterAudioNarrator()
    @State private var presentationMode: LivingWorldPresentationMode = .interactiveWebBook
    @State private var selectedVolumeNumber: Int = 1
    @State private var activeBeatIndexByChapter: [Int: Int] = [:]
    @State private var completedDebateChapterIds: Set<Int> = []
    @State private var predictionInputs: [String: String] = [:]
    @State private var unlockedCalloutIds: Set<String> = []
    @State private var chapterScope: BiologyChapterScope = .all
    @State private var activeStageID: String = "read"
    @State private var showReviewGuide: Bool = false
    @State private var pendingScrollAnchorId: String? = nil
    private let pulseStore = BioBoardsCatalog.pulseStore

    private func matchesScope(_ chapter: LivingWorldChapter) -> Bool {
        switch chapterScope {
        case .all:
            return true
        case .cambridgeSpine:
            return BioBoardsCatalog.cambridgeSpineChapters.contains(chapter.number)
        case .beyondSchool:
            return !BioBoardsCatalog.cambridgeSpineChapters.contains(chapter.number)
        }
    }

    private var activeChapter: LivingWorldChapter? {
        store.pack.chapters.first(where: { $0.number == store.activeLivingWorldChapter })
            ?? store.pack.chapters.first
    }

    var body: some View {
        Group {
            if presentationMode == .interactiveWebBook {
                fullBleedInteractiveWebBookView
            } else {
                ScrollViewReader { scrollProxy in
                    JournalPage(
                        title: "The Living World",
                        eyebrow: "Story textbook",
                        subtitle: "First-principles biology across 4 volumes, 16 chapters and 4 interactive explorers"
                    ) {
                        modeAndExplorersSection

                        if let chapter = activeChapter {
                            BookKitPaperCard {
                                HStack(alignment: .center, spacing: StandardSpacing.sm) {
                                    VStack(alignment: .leading, spacing: StandardSpacing.xxs) {
                                        Text("CONTINUE WHERE YOU LEFT OFF")
                                            .standardType(.labelSm)
                                            .tracking(1.0)
                                            .foregroundStyle(theme.bookKitPalette.eyebrowColor)
                                        Text("Ch \(chapter.number) · \(chapter.title)")
                                            .standardType(.headlineSm)
                                            .foregroundStyle(theme.ink)
                                    }
                                    Spacer(minLength: StandardSpacing.sm)
                                    Button("Review guide") {
                                        showReviewGuide = true
                                    }
                                    .buttonStyle(BookKitHairlineButtonStyle())
                                }
                            }
                        }

                        BookKitWonderShowcaseStrip(
                            kicker: "WONDER SHOWCASE · INTERACTIVE BIOLOGY LABS",
                            subtitle: "Jump straight into a live model across Volumes I–IV.",
                            vignettes: BioBoardsCatalog.wonderVignettes
                        ) { vignette in
                            store.activeLivingWorldChapter = vignette.chapterNumber
                            store.activeExplorerId = nil
                            if !vignette.widgetId.isEmpty {
                                store.activeWidgetId = vignette.widgetId
                                store.selectedRoom = .labsAtlas
                            } else {
                                presentationMode = .nativeJournal
                            }
                        }
                        volumeAndChapterPickerSection
                        switch presentationMode {
                        case .interactiveBeats:
                            if let chapter = activeChapter {
                                interactiveBeatsChapterView(chapter)
                            }
                        case .nativeJournal:
                            if let chapter = activeChapter {
                                nativeChapterReaderSection(for: chapter, scrollProxy: scrollProxy)
                            }
                        case .interactiveWebBook:
                            interactiveWebStageCard
                        }
                    }
                    .onAppear {
                        if let anchorId = pendingScrollAnchorId {
                            pendingScrollAnchorId = nil
                            DispatchQueue.main.async {
                                withAnimation(.easeInOut(duration: 0.25)) {
                                    scrollProxy.scrollTo(anchorId, anchor: .top)
                                }
                            }
                        }
                    }
                    .onChange(of: pendingScrollAnchorId) { _, anchorId in
                        guard let anchorId else { return }
                        pendingScrollAnchorId = nil
                        DispatchQueue.main.async {
                            withAnimation(.easeInOut(duration: 0.25)) {
                                scrollProxy.scrollTo(anchorId, anchor: .top)
                            }
                        }
                    }
                }
            }
        }
        .onChange(of: store.activeLivingWorldChapter) { _, newChapter in
            audioNarrator.stop()
            if let ch = store.pack.chapters.first(where: { $0.number == newChapter }) {
                selectedVolumeNumber = ch.volumeNumber
            }
        }
        .onDisappear {
            audioNarrator.stop()
        }
        .sheet(isPresented: $showReviewGuide) {
            if let chapter = activeChapter {
                BookKitChapterReviewGuideSheet(
                    data: BioBoardsCatalog.reviewGuideData(for: chapter)
                ) { anchorId in
                    presentationMode = .nativeJournal
                    pendingScrollAnchorId = anchorId
                }
            }
        }
    }

    // MARK: - Full-Bleed Illustrated Book & 3D Stage (No Outer ScrollView Fighting)

    private var fullBleedInteractiveWebBookView: some View {
        VStack(spacing: 0) {
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 6) {
                    Menu {
                        Picker("Reading mode", selection: $presentationMode) {
                            ForEach(LivingWorldPresentationMode.allCases) { mode in
                                Text(mode.title).tag(mode)
                            }
                        }
                    } label: {
                        HStack(spacing: 4) {
                            Image(systemName: "book.pages.fill")
                            Text(horizontalSizeClass == .compact ? "Mode" : presentationMode.title)
                            Image(systemName: "chevron.down")
                                .font(.kymaiaCaption2)
                        }
                    }
                    .buttonStyle(JournalCapsuleButtonStyle(prominence: .tinted, size: .small))
                    .accessibilityIdentifier("living-world.mode-picker")

                    Button("Review Guide & PDF") {
                        showReviewGuide = true
                    }
                    .buttonStyle(JournalCapsuleButtonStyle(prominence: .tinted, size: .small))
                    .accessibilityIdentifier("living-world.review-guide")

                    Button("Book Cover") {
                        store.activeExplorerId = "top"
                        store.activeWidgetId = nil
                    }
                    .buttonStyle(
                        JournalCapsuleButtonStyle(
                            prominence: store.activeExplorerId == "top" ? .filled : .tinted,
                            size: .small
                        )
                    )
                    .accessibilityIdentifier("living-world.explorer.top")

                    ForEach(store.pack.explorers) { explorer in
                        Button(explorer.title) {
                            store.activeExplorerId = explorer.id
                            store.activeWidgetId = nil
                        }
                        .buttonStyle(
                            JournalCapsuleButtonStyle(
                                prominence: store.activeExplorerId == explorer.id ? .filled : .tinted,
                                size: .small
                            )
                        )
                        .accessibilityIdentifier("living-world.explorer.\(explorer.id)")
                    }

                    ForEach(store.pack.chapters) { ch in
                        let isSelected = store.activeExplorerId == nil && ch.number == store.activeLivingWorldChapter
                        Button("Ch \(ch.number): \(ch.title)") {
                            store.activeExplorerId = nil
                            store.activeWidgetId = nil
                            store.activeLivingWorldChapter = ch.number
                            store.updateChapterProgress(chapterNumber: ch.number, fraction: 0.6)
                        }
                        .buttonStyle(
                            JournalCapsuleButtonStyle(
                                prominence: isSelected ? .filled : .ghost,
                                size: .small
                            )
                        )
                        .accessibilityIdentifier("living-world.chapter.\(ch.number)")
                    }
                }
                .padding(.vertical, 2)
            }
            .padding(.horizontal, Spacing.md)
            .padding(.vertical, 6)
            .background(Color.kymaiaSurface)
            .overlay(alignment: .bottom) {
                Rectangle()
                    .fill(Color.kymaiaHairline)
                    .frame(height: 1)
            }

            LivingWorldWebStageView(
                chapterNumber: store.activeLivingWorldChapter,
                targetWidgetId: store.activeWidgetId,
                targetExplorerId: store.activeExplorerId
            )
            .frame(maxWidth: .infinity, maxHeight: .infinity)
        }
        .background(KymaiaBackground())
    }

    // MARK: - Mode Switcher & 4 Front-Matter Explorers

    private var modeAndExplorersSection: some View {
        VStack(alignment: .leading, spacing: Spacing.md) {
            JournalCard {
                VStack(alignment: .leading, spacing: Spacing.sm) {
                    HStack {
                        JournalBadge(symbol: "leaf.fill", tint: .kymaiaSuccess, size: .row)
                        VStack(alignment: .leading, spacing: 2) {
                            Text("Reading & simulation mode")
                                .font(.kymaiaCardTitle)
                                .foregroundStyle(Color.kymaiaInk)
                            Text("Switch anytime between the structured Journal study reader and the full interactive HTML5/Three.js book.")
                                .font(.kymaiaCaption)
                                .foregroundStyle(Color.kymaiaMutedInk)
                        }
                        Spacer()
                    }
                    AdaptiveOptionPicker(
                        "Reading mode",
                        selection: $presentationMode,
                        options: LivingWorldPresentationMode.allCases,
                        titleForOption: \.title
                    )
                    .accessibilityIdentifier("living-world.mode-picker")
                }
            }

            JournalSection(title: "4 Front-matter interactive explorers") {
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: JournalLayout.cardRowSpacing) {
                        ForEach(store.pack.explorers) { explorer in
                            Button {
                                store.activeExplorerId = explorer.id
                                presentationMode = .interactiveWebBook
                            } label: {
                                VStack(alignment: .leading, spacing: Spacing.xs) {
                                    HStack {
                                        JournalBadge(symbol: explorer.symbol, tint: .kymaiaPrimary, size: .row)
                                        Spacer()
                                        JournalChip(text: "Interactive", tone: .accent)
                                    }
                                    Text(explorer.title)
                                        .font(.kymaiaCardTitle)
                                        .foregroundStyle(Color.kymaiaInk)
                                    Text(explorer.subtitle)
                                        .font(.kymaiaCaption)
                                        .foregroundStyle(Color.kymaiaMutedInk)
                                        .lineLimit(2)
                                }
                                .frame(width: 248, alignment: .topLeading)
                                .kymaiaPaperCard(padding: Spacing.md)
                            }
                            .buttonStyle(.plain)
                            .accessibilityIdentifier("living-world.explorer.\(explorer.id)")
                        }
                    }
                }
            }
        }
    }

    // MARK: - Volume & Chapter Selector

    private var volumeAndChapterPickerSection: some View {
        JournalSection(title: "Volumes & chapters (Ch 0 – Ch 15)") {
            VStack(alignment: .leading, spacing: Spacing.sm) {
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: Spacing.xs) {
                        ForEach(store.pack.volumes) { vol in
                            Button {
                                selectedVolumeNumber = vol.number
                                if let firstCh = vol.chapters.first {
                                    store.activeLivingWorldChapter = firstCh
                                }
                            } label: {
                                Text(vol.title)
                            }
                            .buttonStyle(
                                JournalCapsuleButtonStyle(
                                    prominence: selectedVolumeNumber == vol.number ? .filled : .tinted,
                                    size: .small
                                )
                            )
                            .accessibilityIdentifier("living-world.volume.\(vol.number)")
                        }
                    }
                }

                AdaptiveOptionPicker(
                    "Chapter scope",
                    selection: $chapterScope,
                    options: BiologyChapterScope.allCases,
                    titleForOption: \.rawValue
                )
                .accessibilityIdentifier("living-world.scope-picker")

                let chaptersInVol = store.pack.chapters.filter {
                    (chapterScope == .all ? $0.volumeNumber == selectedVolumeNumber : true) && matchesScope($0)
                }
                FlowLayout(spacing: Spacing.xs) {
                    ForEach(chaptersInVol) { ch in
                        let isSelected = ch.number == store.activeLivingWorldChapter
                        Button {
                            store.activeLivingWorldChapter = ch.number
                            store.activeExplorerId = nil
                            store.updateChapterProgress(chapterNumber: ch.number, fraction: 0.6)
                        } label: {
                            Text("Ch \(ch.number): \(ch.title)")
                        }
                        .buttonStyle(
                            JournalCapsuleButtonStyle(
                                prominence: isSelected ? .filled : .ghost,
                                size: .small
                            )
                        )
                        .accessibilityIdentifier("living-world.chapter.\(ch.number)")
                    }
                }
            }
        }
    }

    // MARK: - Full Interactive Web Stage

    private var interactiveWebStageCard: some View {
        JournalCard {
            VStack(alignment: .leading, spacing: Spacing.sm) {
                HStack {
                    Text(
                        store.activeExplorerId != nil
                            ? "Explorer: \(store.activeExplorerId ?? "")"
                            : "Interactive Book · Chapter \(store.activeLivingWorldChapter)"
                    )
                    .font(.kymaiaCardTitle)
                    Spacer()
                    Button("Back to Journal Reader") {
                        presentationMode = .nativeJournal
                    }
                    .buttonStyle(JournalCapsuleButtonStyle(prominence: .tinted, size: .small))
                }

                LivingWorldWebStageView(
                    chapterNumber: store.activeLivingWorldChapter,
                    targetWidgetId: store.activeWidgetId,
                    targetExplorerId: store.activeExplorerId
                )
                .frame(minHeight: 680)
                .padding(6)
                .background(
                    RoundedRectangle(cornerRadius: CornerRadius.medium, style: .continuous)
                        .fill(Color(red: 0.04, green: 0.08, blue: 0.11))
                )
                .clipShape(RoundedRectangle(cornerRadius: CornerRadius.medium, style: .continuous))
                .overlay(
                    RoundedRectangle(cornerRadius: CornerRadius.medium, style: .continuous)
                        .strokeBorder(Color.kymaiaSuccess.opacity(0.45), lineWidth: 1.4)
                )
            }
        }
    }

    // MARK: - Native Journal Chapter Reader

    @ViewBuilder
    private func nativeChapterReaderSection(for chapter: LivingWorldChapter, scrollProxy: ScrollViewProxy) -> some View {
        let chapterWidgets = store.pack.widgets.filter { $0.chapter == chapter.number }
        let chapterAtlas = store.pack.atlasLessons.filter { $0.chapter == chapter.number }
        let linkedSchoolUnits = store.pack.schoolTextbook.units.filter {
            $0.livingWorldChapters.contains(chapter.number)
        }

        let chapterBoards = BioBoardsCatalog.shared.boards(forChapter: chapter.number)
        let chapterExampleBoards = chapterBoards.filter { $0.kind == .example }
        let bridge = PhenomenonToMechanismBridge.bridge(forChapter: chapter.number)

        HStack {
            BookKitScrollStageBar(
                stages: [
                    BookKitScrollStageItem(id: "read", title: "1. Read"),
                    BookKitScrollStageItem(id: "boards", title: "2. Boards (\(chapterExampleBoards.count))"),
                    BookKitScrollStageItem(id: "debate", title: "3. Debate"),
                    BookKitScrollStageItem(id: "pulse", title: "4. Pulse"),
                ],
                activeStage: activeStageID
            ) { next in
                activeStageID = next
                DispatchQueue.main.async {
                    withAnimation(.easeInOut(duration: 0.25)) {
                        scrollProxy.scrollTo("stage-\(next)", anchor: .top)
                    }
                }
            }
            Button {
                showReviewGuide = true
            } label: {
                Label("Review Guide & PDF", systemImage: "doc.richtext")
                    .standardType(.labelMd)
            }
            .buttonStyle(BookKitHairlineButtonStyle())
        }

        if !chapterExampleBoards.isEmpty {
            JournalSection(title: "Interactive Worked-Example Boards") {
                VStack(alignment: .leading, spacing: StandardSpacing.sm) {
                    ForEach(chapterExampleBoards) { board in
                        BookKitBoardDisclosure(
                            board: board,
                            boardsRootURL: BioBoardsCatalog.boardsRootURL,
                            chapterInvariant: bridge.ahaMechanismInvariant
                        )
                    }
                }
            }
            .id("stage-boards")
        }

        BiologyChapterExplainerBar(
            title: "Chapter \(chapter.number): \(chapter.title)",
            segments: [
                chapter.hookSummary.isEmpty ? "Chapter \(chapter.number): \(chapter.title)" : chapter.hookSummary
            ] + chapter.sections.prefix(3).map { "\($0.heading): \($0.excerpt)" },
            simplerVariant: "In plain words: \(chapter.title) shows how molecules and cells follow physical and chemical rules to keep a living organism running.",
            mumbaiExample: "Think of Mumbai during the monsoon: every cell in a banyan tree along Marine Drive or in your own lungs relies on the exact mechanisms in Chapter \(chapter.number) (\(chapter.title)).",
            quickCheckQuestion: chapter.callouts.first(where: { $0.kind == "check" || $0.kind == "predict" })?.body
                ?? "Can you explain the central mechanism of Chapter \(chapter.number) (\(chapter.title)) using two key terms from this chapter?"
        )
        .id("explainer-ch-\(chapter.number)")

        JournalCard {
            VStack(alignment: .leading, spacing: Spacing.md) {
                HStack {
                    JournalChip(text: chapter.volumeTitle, tone: .accent)
                    JournalChip(text: "Chapter \(chapter.number)", tone: .good)
                    Spacer()
                    Button {
                        presentationMode = .interactiveWebBook
                    } label: {
                        Label("Open interactive 3D workbench", systemImage: "cube.transparent.fill")
                    }
                    .buttonStyle(BrassButtonStyle())
                    .accessibilityIdentifier("living-world.open-web-workbench")
                }

                Text("Chapter \(chapter.number) — \(chapter.title)")
                    .font(.kymaiaTitle2)
                    .foregroundStyle(Color.kymaiaInk)

                if !chapter.hookSummary.isEmpty {
                    Text(chapter.hookSummary)
                        .font(.kymaiaSerifProse)
                        .foregroundStyle(Color.kymaiaInk)
                }

                if !linkedSchoolUnits.isEmpty {
                    VStack(alignment: .leading, spacing: Spacing.xs) {
                        Text("Bridges directly to your Cambridge Science 8 textbook:")
                            .font(.kymaiaCaption.weight(.semibold))
                            .foregroundStyle(Color.kymaiaMutedInk)
                        FlowLayout(spacing: Spacing.xs) {
                            ForEach(linkedSchoolUnits) { u in
                                Button {
                                    store.selectedUnitNumber = u.unitNumber
                                    store.selectedRoom = .schoolScience
                                } label: {
                                    Label("Unit \(u.unitNumber): \(u.title) (LB p. \(u.learnersBookStartPage))", systemImage: "book.closed")
                                }
                                .buttonStyle(JournalCapsuleButtonStyle(prominence: .tinted, size: .small))
                            }
                        }
                    }
                }

                if !chapter.keyTerms.isEmpty {
                    VStack(alignment: .leading, spacing: Spacing.xs) {
                        Text("Key vocabulary in this chapter")
                            .font(.kymaiaCaption.weight(.semibold))
                            .foregroundStyle(Color.kymaiaMutedInk)
                        FlowLayout(spacing: 6) {
                            ForEach(chapter.keyTerms, id: \.self) { term in
                                JournalChip(text: term, tone: .neutral)
                            }
                        }
                    }
                }
            }
        }

        // Prologue & Opening Ligne-Claire Comic Strips
        if let prologue = chapter.prologueComic {
            BioComicStripCardView(strip: prologue, chapterNumber: chapter.number)
        }
        if let opener = chapter.openerComic {
            BioComicStripCardView(strip: opener, chapterNumber: chapter.number)
        }

        // Sections interleaved with Dual-Coded Figures
        JournalSection(title: "Sections & Visual Plates in Chapter \(chapter.number) (\(chapter.sections.count))") {
            VStack(spacing: Spacing.md) {
                ForEach(Array(chapter.sections.enumerated()), id: \.element.id) { idx, sec in
                    JournalCard {
                        VStack(alignment: .leading, spacing: Spacing.sm) {
                            Text(sec.heading)
                                .font(.kymaiaTitle3)
                                .foregroundStyle(Color.kymaiaInk)
                            Text(sec.excerpt)
                                .font(.kymaiaSerifProse)
                                .foregroundStyle(Color.kymaiaInk)
                        }
                    }
                    .id(sec.id)
                    if idx < chapter.figures.count {
                        let fig = chapter.figures[idx]
                        BioChapterVisualPlateCard(
                            chapterNumber: chapter.number,
                            figureTitle: fig.title,
                            caption: fig.caption,
                            widgetId: chapter.widgets.indices.contains(idx) ? chapter.widgets[idx] : chapter.widgets.first,
                            onOpen3DStage: {
                                presentationMode = .interactiveWebBook
                            }
                        )
                    }
                }
            }
        }
        .id("stage-read")

        // Inline Live 3D / 2D Stage right inside Native Journal Reader
        JournalSection(title: "Interactive 3D & 2D Stage · Chapter \(chapter.number)") {
            JournalCard {
                VStack(alignment: .leading, spacing: Spacing.sm) {
                    HStack {
                        JournalChip(label: "Live @saxster/atlas Stage", systemImage: "cube.transparent.fill", tone: .accent)
                        Spacer()
                        Button("Expand Full Illustrated Book") {
                            presentationMode = .interactiveWebBook
                        }
                        .buttonStyle(JournalCapsuleButtonStyle(prominence: .tinted, size: .small))
                    }
                    LivingWorldWebStageView(
                        chapterNumber: chapter.number,
                        targetWidgetId: chapter.widgets.first
                    )
                    .frame(minHeight: 420)
                    .clipShape(RoundedRectangle(cornerRadius: CornerRadius.medium, style: .continuous))
                    .overlay(
                        RoundedRectangle(cornerRadius: CornerRadius.medium, style: .continuous)
                            .strokeBorder(Color.kymaiaHairline, lineWidth: 1)
                    )
                }
            }
        }

        // Callouts (Predict, Check, Careful, School, Home)
        if !chapter.callouts.isEmpty {
            JournalSection(title: "Predictions, checks, misconception traps & school syllabus bridges") {
                VStack(spacing: Spacing.md) {
                    ForEach(chapter.callouts) { callout in
                        calloutCard(callout, chapterNumber: chapter.number)
                    }
                }
            }
        }

        // Chapter Interactive Widgets & 3D Atlas Lessons
        if !chapterWidgets.isEmpty || !chapterAtlas.isEmpty {
            JournalSection(title: "Interactive simulations (\(chapterWidgets.count)) & 3D Atlas lessons (\(chapterAtlas.count))") {
                VStack(spacing: Spacing.md) {
                    ForEach(chapterWidgets) { widget in
                        JournalCard {
                            VStack(alignment: .leading, spacing: Spacing.sm) {
                                HStack {
                                    JournalChip(text: widget.is3D ? "3D Simulation" : "Interactive Lab", tone: .accent)
                                    if store.widgetStamps[widget.id] != nil {
                                        JournalChip(label: "Stamped", systemImage: "checkmark.seal.fill", tone: .good)
                                    }
                                    Spacer()
                                }
                                Text(widget.title)
                                    .font(.kymaiaCardTitle)
                                Text(widget.challengePrompt)
                                    .font(.kymaiaBody)
                                    .foregroundStyle(Color.kymaiaMutedInk)
                                HStack(spacing: Spacing.sm) {
                                    Button {
                                        store.activeWidgetId = widget.id
                                        store.selectedRoom = .labsAtlas
                                    } label: {
                                        Label("Open in 3D Labs Bench", systemImage: "cube.transparent")
                                    }
                                    .buttonStyle(JournalCapsuleButtonStyle(prominence: .tinted, size: .small))

                                    Button {
                                        _ = store.freezeWidgetIntoLabLog(
                                            widget: widget,
                                            readout: "Frozen from Chapter \(chapter.number): \(chapter.title)"
                                        )
                                    } label: {
                                        Label("Freeze & Sketch in Lab Log", systemImage: "pencil.and.scribble")
                                    }
                                    .buttonStyle(JournalCapsuleButtonStyle(prominence: .tinted, size: .small))
                                }
                            }
                        }
                    }
                }
            }
        }

        // Everyday Clue -> Inside the Cell -> Key Rule Bridge
        JournalSection(title: "How It Works · Everyday Clue to Biology Rule") {
            PhenomenonMechanismBridgeCard(bridge: PhenomenonToMechanismBridge.bridge(forChapter: chapter.number))
        }

        // Peer Biological Debate ("Who Is Right & Why?")
        JournalSection(title: "Who Is Right & Why?") {
            BiologicalDebateCardView(scenario: BiologicalDebateCatalog.scenario(forChapter: chapter.number)) { _ in
                completedDebateChapterIds.insert(chapter.number)
            }
        }
        .id("stage-debate")

        // End-of-Chapter 4-Rung Questions & Answers, Flashcard & 5-Question Quick Quiz Bench
        JournalSection(title: "End-of-Chapter Questions & Answers, Flashcards & Quick Quiz") {
            ChapterMasteryAndQuizBenchView(chapterNumber: chapter.number, chapterTitle: chapter.title)
        }

        // Closing Ligne-Claire Comic Resolution Strip
        if let closer = chapter.closerComic {
            BioComicStripCardView(strip: closer, chapterNumber: chapter.number)
        }

        BookKitChapterPulsePills(
            chapterNumber: chapter.number,
            store: pulseStore,
            prompt: "How did Chapter \(chapter.number) (\(chapter.title)) feel?",
            onSelect: { pulse in
                if pulse == .stillFuzzy {
                    store.updateChapterProgress(chapterNumber: chapter.number, fraction: 0.75)
                } else if pulse == .madeSense {
                    store.updateChapterProgress(chapterNumber: chapter.number, fraction: 1.0)
                }
            }
        )
        .id("stage-pulse")
    }

    // MARK: - Step-by-Step Interactive Guide Mode

    @ViewBuilder
    private func interactiveBeatsChapterView(_ chapter: LivingWorldChapter) -> some View {
        let beats = ChapterInteractiveBeatEngine.beats(for: chapter)
        let currentIndex = min(max(0, activeBeatIndexByChapter[chapter.number] ?? 0), max(0, beats.count - 1))
        let currentBeat = beats[currentIndex]
        let isBeatGateSatisfied = isBeatUnlocked(currentBeat, chapterNumber: chapter.number)

        JournalSection(title: "Chapter \(chapter.number): \(chapter.title) · Step \(currentIndex + 1) of \(beats.count)") {
            if currentIndex == 0, let opener = chapter.openerComic {
                BioComicStripCardView(strip: opener, chapterNumber: chapter.number)
            }

            JournalCard {
                VStack(alignment: .leading, spacing: Spacing.md) {
                    // Top Read & Listen bar + Step counter
                    HStack(spacing: Spacing.xs) {
                        JournalChip(
                            label: currentBeat.kind.badgeLabel,
                            systemImage: currentBeat.kind.systemImage,
                            tone: .accent
                        )
                        JournalChip(
                            text: "Step \(currentIndex + 1) / \(beats.count) · ~\(max(1, currentBeat.estimatedSeconds / 60))m",
                            tone: .neutral
                        )
                        Spacer()
                        Button {
                            audioNarrator.togglePlayPause(for: currentBeat)
                        } label: {
                            Label(
                                audioNarrator.isPlaying && audioNarrator.activeBeatId == currentBeat.id
                                    ? "Pause"
                                    : "Read & Listen",
                                systemImage: audioNarrator.isPlaying && audioNarrator.activeBeatId == currentBeat.id
                                    ? "pause.circle.fill"
                                    : "speaker.wave.2.fill"
                            )
                        }
                        .buttonStyle(JournalCapsuleButtonStyle(prominence: .tinted, size: .small))
                        .accessibilityIdentifier("living-world.beat.audio-toggle")

                        Button("\(String(format: "%.2gx", audioNarrator.playbackSpeedMultiplier))") {
                            audioNarrator.cycleSpeed(restartingIfPlaying: currentBeat)
                        }
                        .buttonStyle(JournalCapsuleButtonStyle(prominence: .ghost, size: .small))
                        .accessibilityIdentifier("living-world.beat.audio-speed")
                    }

                    // Segmented Step Progress Rail
                    HStack(spacing: Spacing.xs) {
                        ForEach(beats) { beat in
                            Button {
                                audioNarrator.stop()
                                activeBeatIndexByChapter[chapter.number] = beat.index
                            } label: {
                                RoundedRectangle(cornerRadius: CornerRadius.micro, style: .continuous)
                                    .fill(
                                        beat.index < currentIndex
                                            ? Color.kymaiaSuccess
                                            : (beat.index == currentIndex ? Color.kymaiaPrimary : Color.kymaiaControlFill)
                                    )
                                    .frame(height: BioFigureGeometry.beatRailHeight)
                            }
                            .buttonStyle(.plain)
                            .accessibilityLabel("Step \(beat.index + 1): \(beat.title)")
                        }
                    }

                    Text(currentBeat.eyebrow)
                        .font(.kymaiaCaption.weight(.semibold))
                        .foregroundStyle(Color.kymaiaMutedInk)

                    Text(currentBeat.title)
                        .font(.kymaiaTitle3)
                        .foregroundStyle(Color.kymaiaInk)

                    if currentBeat.kind != .interactiveLabAndMechanism && currentBeat.kind != .misconceptionDebate {
                        let fig = chapter.figures.indices.contains(currentIndex % max(1, chapter.figures.count))
                            ? chapter.figures[currentIndex % max(1, chapter.figures.count)]
                            : nil
                        VStack(alignment: .leading, spacing: Spacing.xs) {
                            BioSpecimenPlateCanvas(
                                chapterNumber: chapter.number,
                                figureId: fig?.id ?? currentBeat.widgetIds.first ?? currentBeat.id,
                                callouts: []
                            )
                            .frame(height: 152)
                            .clipShape(RoundedRectangle(cornerRadius: CornerRadius.small, style: .continuous))
                            .overlay(
                                RoundedRectangle(cornerRadius: CornerRadius.small, style: .continuous)
                                    .strokeBorder(Color.kymaiaHairline, lineWidth: 1)
                            )
                            if let fig {
                                Text(fig.caption)
                                    .font(.kymaiaCaption)
                                    .foregroundStyle(Color.kymaiaMutedInk)
                            }
                        }

                        Text(currentBeat.bodyMarkdown)
                            .font(.kymaiaSerifProse)
                            .foregroundStyle(Color.kymaiaInk)
                    }

                    if !currentBeat.keyTerms.isEmpty {
                        FlowLayout(spacing: Spacing.xs) {
                            ForEach(currentBeat.keyTerms, id: \.self) { term in
                                JournalChip(text: term, tone: .accent)
                            }
                        }
                    }

                    if !currentBeat.widgetIds.isEmpty {
                        FlowLayout(spacing: Spacing.xs) {
                            ForEach(currentBeat.widgetIds, id: \.self) { wid in
                                Button {
                                    store.activeWidgetId = wid
                                    store.selectedRoom = .labsAtlas
                                } label: {
                                    Label("Launch Lab: \(wid.replacingOccurrences(of: "_", with: " "))", systemImage: "cube.transparent")
                                }
                                .buttonStyle(JournalCapsuleButtonStyle(prominence: .tinted, size: .small))
                            }
                        }
                    }

                    // Prev / Next Beat Navigation
                    HStack(spacing: Spacing.sm) {
                        Button {
                            audioNarrator.stop()
                            if currentIndex > 0 {
                                activeBeatIndexByChapter[chapter.number] = currentIndex - 1
                            }
                        } label: {
                            Label("Previous Beat", systemImage: "chevron.left")
                        }
                        .buttonStyle(JournalCapsuleButtonStyle(prominence: .ghost, size: .small))
                        .disabled(currentIndex == 0)

                        Spacer()

                        if !isBeatGateSatisfied {
                            JournalChip(
                                label: "Complete check below to unlock next beat",
                                systemImage: "lock.fill",
                                tone: .warn
                            )
                        }

                        Button {
                            audioNarrator.stop()
                            if currentIndex + 1 < beats.count {
                                activeBeatIndexByChapter[chapter.number] = currentIndex + 1
                                let newFraction = Double(currentIndex + 2) / Double(beats.count)
                                store.updateChapterProgress(
                                    chapterNumber: chapter.number,
                                    fraction: newFraction,
                                    addPrediction: false,
                                    addCheck: false
                                )
                            } else {
                                store.updateChapterProgress(
                                    chapterNumber: chapter.number,
                                    fraction: 1.0,
                                    addPrediction: false,
                                    addCheck: true
                                )
                            }
                        } label: {
                            Label(
                                currentIndex + 1 < beats.count ? "Next Beat" : "Complete Chapter \(chapter.number)",
                                systemImage: currentIndex + 1 < beats.count ? "chevron.right" : "checkmark.seal.fill"
                            )
                        }
                        .buttonStyle(JournalCapsuleButtonStyle(prominence: .filled, size: .small))
                        .disabled(!isBeatGateSatisfied)
                        .accessibilityIdentifier("living-world.beat.next")
                    }
                }
            }

            if let callout = currentBeat.callout {
                calloutCard(callout, chapterNumber: chapter.number)
            }

            if let bridge = currentBeat.bridge {
                PhenomenonMechanismBridgeCard(bridge: bridge)
            }

            if let debate = currentBeat.debate {
                BiologicalDebateCardView(scenario: debate) { _ in
                    completedDebateChapterIds.insert(chapter.number)
                }
            }

            if currentIndex == beats.count - 1 {
                ChapterMasteryAndQuizBenchView(chapterNumber: chapter.number, chapterTitle: chapter.title)
            }

            if currentIndex == beats.count - 1, let closer = chapter.closerComic {
                BioComicStripCardView(strip: closer, chapterNumber: chapter.number)
            }
        }
    }

    private func isBeatUnlocked(_ beat: ChapterInteractiveBeat, chapterNumber: Int) -> Bool {
        guard beat.requiresInteractionToAdvance else { return true }
        switch beat.kind {
        case .calloutGate:
            guard let callout = beat.callout else { return true }
            if callout.kind != "predict" && callout.kind != "check" {
                return true
            }
            return (store.calloutResponses[callout.id]?.isUnlocked == true)
                || unlockedCalloutIds.contains(callout.id)
        case .misconceptionDebate:
            return completedDebateChapterIds.contains(chapterNumber)
        default:
            return true
        }
    }

    private func calloutCard(_ callout: LivingWorldCallout, chapterNumber: Int) -> some View {
        let isGate = (callout.kind == "predict" || callout.kind == "check")
        let persisted = store.calloutResponses[callout.id]
        let isUnlocked = (persisted?.isUnlocked == true) || unlockedCalloutIds.contains(callout.id)
        let currentText = predictionInputs[callout.id] ?? persisted?.responseText ?? ""
        let tone: JournalChip.Tone = {
            switch callout.kind {
            case "careful": return .warn
            case "school", "check": return .good
            default: return .accent
            }
        }()

        let parts: (question: String, reveal: String?) = {
            if let range = callout.body.range(of: "\n\nWhat happens: ") {
                return (String(callout.body[..<range.lowerBound]), String(callout.body[range.upperBound...]))
            }
            if let range = callout.body.range(of: "\n\nAnswer: ") {
                return (String(callout.body[..<range.lowerBound]), String(callout.body[range.upperBound...]))
            }
            return (callout.body, nil)
        }()

        return JournalCard {
            VStack(alignment: .leading, spacing: Spacing.sm) {
                HStack {
                    Label(callout.badgeText, systemImage: callout.symbolName)
                        .font(.kymaiaCaption.weight(.semibold))
                        .foregroundStyle(Color.kymaiaPrimary)
                    Spacer()
                    JournalChip(text: callout.title, tone: tone)
                }

                if isGate && !isUnlocked {
                    Text(parts.question)
                        .font(.kymaiaSerifProse)
                        .foregroundStyle(Color.kymaiaInk)

                    Text("Write your prediction or answer before revealing the explanation:")
                        .font(.kymaiaCaption)
                        .foregroundStyle(Color.kymaiaMutedInk)
                    TextField(
                        "Type your prediction or explanation…",
                        text: Binding(
                            get: { currentText },
                            set: { predictionInputs[callout.id] = $0 }
                        )
                    )
                    .learnerTextInput(.retrieval)
                    .textFieldStyle(.roundedBorder)

                    Button("Commit & reveal") {
                        unlockedCalloutIds.insert(callout.id)
                        store.saveCalloutResponse(
                            calloutId: callout.id,
                            chapterNumber: chapterNumber,
                            responseText: currentText,
                            isUnlocked: true
                        )
                        store.updateChapterProgress(
                            chapterNumber: chapterNumber,
                            fraction: 0.85,
                            addPrediction: callout.kind == "predict",
                            addCheck: callout.kind == "check"
                        )
                    }
                    .buttonStyle(JournalCapsuleButtonStyle(prominence: .tinted, size: .small))
                } else {
                    if !currentText.isEmpty {
                        Text("Your prediction: \(currentText)")
                            .font(.kymaiaCaption)
                            .foregroundStyle(Color.kymaiaPrimary)
                    }
                    Text(callout.body)
                        .font(.kymaiaSerifProse)
                        .foregroundStyle(Color.kymaiaInk)
                }
            }
        }
    }
}

// MARK: - Chapter-End 4-Rung Q&A, Flashcards & 5-Question Checkpoint Quiz Bench

struct ChapterMasteryAndQuizBenchView: View {
    enum BenchTab: String, CaseIterable, Identifiable {
        case endOfChapterQA = "End-of-Chapter Q&A (4 Rungs)"
        case flashcards = "Chapter Flashcards"
        case quickQuiz = "5-Question Quick Quiz"

        var id: String { rawValue }
    }

    let chapterNumber: Int
    let chapterTitle: String

    @State private var activeTab: BenchTab = .endOfChapterQA
    @State private var eocDrafts: [String: String] = [:]
    @State private var eocRevealed: Set<String> = []
    @State private var eocUsingTwin: Set<String> = []
    @State private var eocConfidence: [String: LearnerConfidenceStop] = [:]
    @State private var flashcardMode: ChapterFlashcardStudyMode = .forward
    @State private var flashcardRevealed: Bool = false
    @State private var flashcardDraft: String = ""
    @State private var quizSelections: [String: Int] = [:]

    private var synthesisQuestions: [ChapterEndSynthesisQuestion] {
        ChapterFlashcardAndSynthesisCatalog.endOfChapterQuestions(forChapter: chapterNumber)
    }

    private var atomicCard: ChapterAtomicFlashcard {
        ChapterFlashcardAndSynthesisCatalog.atomicFlashcards.first(where: { $0.chapterNumber == chapterNumber })
            ?? ChapterFlashcardAndSynthesisCatalog.atomicFlashcards[0]
    }

    private var quizItems: [ChapterQuickQuizItem] {
        ChapterFlashcardAndSynthesisCatalog.quickQuiz(forChapter: chapterNumber)
    }

    var body: some View {
        JournalCard {
            VStack(alignment: .leading, spacing: Spacing.md) {
                HStack {
                    JournalBadge(symbol: "graduationcap.fill", tint: .kymaiaPrimary, size: .row)
                    VStack(alignment: .leading, spacing: 2) {
                        Text("Chapter \(chapterNumber) Active Retrieval & Synthesis Bench")
                            .font(.kymaiaCardTitle)
                            .foregroundStyle(Color.kymaiaInk)
                        Text("Climb the 4-rung Q&A ladder, flip bidirectional/cloze flashcards, or take the 5-question checkpoint sprint.")
                            .font(.kymaiaCaption)
                            .foregroundStyle(Color.kymaiaMutedInk)
                    }
                    Spacer()
                }

                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: Spacing.xs) {
                        ForEach(BenchTab.allCases) { tab in
                            Button(tab.rawValue) {
                                activeTab = tab
                            }
                            .buttonStyle(
                                JournalCapsuleButtonStyle(
                                    prominence: activeTab == tab ? .filled : .tinted,
                                    size: .small
                                )
                            )
                            .accessibilityIdentifier("chapter-bench.tab.\(tab.rawValue)")
                        }
                    }
                }

                Divider()

                switch activeTab {
                case .endOfChapterQA:
                    endOfChapterQASection
                case .flashcards:
                    chapterFlashcardSection
                case .quickQuiz:
                    quickQuizSection
                }
            }
        }
    }

    @ViewBuilder
    private var endOfChapterQASection: some View {
        VStack(alignment: .leading, spacing: Spacing.md) {
            ForEach(synthesisQuestions) { q in
                let isTwin = eocUsingTwin.contains(q.id)
                let isRevealed = eocRevealed.contains(q.id)
                let draft = eocDrafts[q.id] ?? ""
                let promptText = (isTwin && q.transferTwinPrompt != nil) ? "[\(q.transferTwinTitle ?? "New Scenario")] \(q.transferTwinPrompt!)" : q.prompt
                let modelText = (isTwin && q.transferTwinAnswer != nil) ? q.transferTwinAnswer! : q.modelAnswer
                let eval = AnswerComparison.evaluateRecall(spoken: draft, expected: modelText, keyTerms: q.keywords)

                VStack(alignment: .leading, spacing: Spacing.sm) {
                    HStack {
                        JournalChip(text: q.rungTitle, tone: .accent)
                        JournalChip(text: "\(q.marks) marks", tone: .neutral)
                        Spacer()
                        if q.transferTwinPrompt != nil {
                            Button(isTwin ? "Switch to Original" : "Try Transfer Twin (New Scenario)") {
                                if isTwin {
                                    eocUsingTwin.remove(q.id)
                                } else {
                                    eocUsingTwin.insert(q.id)
                                }
                            }
                            .buttonStyle(JournalCapsuleButtonStyle(prominence: isTwin ? .filled : .tinted, size: .small))
                        }
                    }

                    Text(promptText)
                        .font(.kymaiaSerifProse)
                        .foregroundStyle(Color.kymaiaInk)

                    TextField(
                        "Write your answer or calculation before checking the mark scheme…",
                        text: Binding(
                            get: { draft },
                            set: { eocDrafts[q.id] = $0 }
                        ),
                        axis: .vertical
                    )
                    .textFieldStyle(.roundedBorder)
                    .learnerTextInput(.retrieval)

                    if !isRevealed {
                        Button("Check against Cambridge mark scheme") {
                            eocRevealed.insert(q.id)
                        }
                        .buttonStyle(JournalCapsuleButtonStyle(prominence: .tinted, size: .small))
                    } else {
                        VStack(alignment: .leading, spacing: Spacing.xs) {
                            HStack {
                                JournalChip(
                                    text: "\(eval.matchedKeyTerms.count) of \(q.keywords.count) key ideas matched",
                                    tone: eval.matchedKeyTerms.count >= max(1, q.keywords.count / 2) ? .good : .warn
                                )
                                if !eval.matchedKeyTerms.isEmpty {
                                    Text("Matched: \(eval.matchedKeyTerms.joined(separator: ", "))")
                                        .font(.kymaiaCaption)
                                        .foregroundStyle(Color.kymaiaSuccess)
                                }
                            }
                            if !eval.missingKeyTerms.isEmpty {
                                Text("Still to include: \(eval.missingKeyTerms.joined(separator: ", "))")
                                    .font(.kymaiaCaption)
                                    .foregroundStyle(Color.kymaiaWarning)
                            }
                            Text("Model answer: \(modelText)")
                                .font(.kymaiaSerifProse)
                                .foregroundStyle(Color.kymaiaInk)
                        }
                        .padding(Spacing.sm)
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .background(
                            RoundedRectangle(cornerRadius: CornerRadius.small, style: .continuous)
                                .fill(Color.kymaiaElevatedSurface)
                        )
                    }
                }
                .padding(Spacing.sm)
                .background(
                    RoundedRectangle(cornerRadius: CornerRadius.small, style: .continuous)
                        .fill(Color.kymaiaBackground)
                )
            }
        }
    }

    @ViewBuilder
    private var chapterFlashcardSection: some View {
        let syntheticFSRS = FSRSCardRecord(
            id: atomicCard.id,
            topicCode: atomicCard.topicCode,
            chapterNumber: atomicCard.chapterNumber,
            frontPrompt: atomicCard.frontPrompt,
            backAnswer: atomicCard.backAnswer,
            stability: 2.0,
            difficulty: 4.2,
            elapsedDays: 0,
            scheduledDays: 1,
            reps: 0,
            lapses: 0,
            state: 0,
            dueAt: Date(),
            lastReviewAt: nil
        )
        let promptText = ChapterFlashcardAndSynthesisCatalog.prompt(for: syntheticFSRS, mode: flashcardMode)
        let eval = AnswerComparison.evaluateRecall(spoken: flashcardDraft, expected: atomicCard.backAnswer, keyTerms: atomicCard.keyTerms)

        VStack(alignment: .leading, spacing: Spacing.sm) {
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: Spacing.xs) {
                    ForEach(ChapterFlashcardStudyMode.allCases) { mode in
                        Button(mode.title) {
                            flashcardMode = mode
                            flashcardRevealed = false
                        }
                        .buttonStyle(
                            JournalCapsuleButtonStyle(
                                prominence: flashcardMode == mode ? .filled : .ghost,
                                size: .small
                            )
                        )
                    }
                }
            }

            Text(atomicCard.conceptTitle)
                .font(.kymaiaCardTitle)
                .foregroundStyle(Color.kymaiaPrimaryStrong)

            Text(promptText)
                .font(.kymaiaSerifProse)
                .foregroundStyle(Color.kymaiaInk)

            TextField("Type key terms before flipping…", text: $flashcardDraft, axis: .vertical)
                .textFieldStyle(.roundedBorder)
                .learnerTextInput(.retrieval)

            Button(flashcardRevealed ? "Fold card back" : "Flip card & check key terms") {
                flashcardRevealed.toggle()
            }
            .buttonStyle(JournalCapsuleButtonStyle(prominence: .filled, size: .small))

            if flashcardRevealed {
                VStack(alignment: .leading, spacing: Spacing.xs) {
                    Text("Anchor terms matched: \(eval.matchedKeyTerms.count) of \(atomicCard.keyTerms.count) (\(atomicCard.keyTerms.joined(separator: ", ")))")
                        .font(.kymaiaCaption.weight(.semibold))
                        .foregroundStyle(Color.kymaiaSuccess)
                    Text(atomicCard.backAnswer)
                        .font(.kymaiaSerifProse)
                        .foregroundStyle(Color.kymaiaInk)
                }
                .padding(Spacing.sm)
                .frame(maxWidth: .infinity, alignment: .leading)
                .background(
                    RoundedRectangle(cornerRadius: CornerRadius.small, style: .continuous)
                        .fill(Color.kymaiaElevatedSurface)
                )
            }
        }
    }

    @ViewBuilder
    private var quickQuizSection: some View {
        let correctCount = quizItems.filter { quizSelections[$0.id] == $0.correctIndex }.count
        VStack(alignment: .leading, spacing: Spacing.md) {
            HStack {
                JournalChip(text: "5-Question Interleaved Checkpoint Sprint", tone: .accent)
                JournalChip(text: "\(quizSelections.count)/\(quizItems.count) answered · \(correctCount) correct", tone: .good)
                Spacer()
                if !quizSelections.isEmpty {
                    Button("Reset sprint") {
                        quizSelections.removeAll()
                    }
                    .buttonStyle(JournalCapsuleButtonStyle(prominence: .ghost, size: .small))
                }
            }

            ForEach(quizItems) { item in
                let selected = quizSelections[item.id]
                VStack(alignment: .leading, spacing: Spacing.xs) {
                    HStack {
                        JournalChip(text: item.badgeTitle, tone: .neutral)
                        if let selected {
                            JournalChip(
                                text: selected == item.correctIndex ? "Mechanism Verified" : "Misconception Trap",
                                tone: selected == item.correctIndex ? .good : .warn
                            )
                        }
                        Spacer()
                    }

                    Text(item.prompt)
                        .font(.kymaiaSerifProse)
                        .foregroundStyle(Color.kymaiaInk)

                    ForEach(Array(item.options.enumerated()), id: \.offset) { idx, opt in
                        Button {
                            quizSelections[item.id] = idx
                        } label: {
                            HStack(alignment: .top, spacing: Spacing.xs) {
                                Text(["A.", "B.", "C.", "D."][idx % 4])
                                    .font(.kymaiaCaption.weight(.bold))
                                Text(opt)
                                    .font(.kymaiaBody)
                                    .multilineTextAlignment(.leading)
                                Spacer()
                            }
                            .padding(Spacing.xs)
                            .background(
                                RoundedRectangle(cornerRadius: CornerRadius.small, style: .continuous)
                                    .fill(selected == idx ? Color.kymaiaSelectionFill : Color.kymaiaSurface)
                            )
                        }
                        .buttonStyle(.plain)
                    }

                    if selected != nil {
                        Text(item.diagnosticExplanation)
                            .font(.kymaiaCaption)
                            .foregroundStyle(Color.kymaiaSecondaryInk)
                            .padding(Spacing.xs)
                    }
                }
                .padding(Spacing.sm)
                .background(
                    RoundedRectangle(cornerRadius: CornerRadius.small, style: .continuous)
                        .fill(Color.kymaiaBackground)
                )
            }
        }
    }
}
