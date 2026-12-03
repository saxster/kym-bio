import Foundation
import SwiftUI

/// Single-source Biology catalog wrapping `KymBookKit`'s shared `BookKitBoardCatalog`,
/// `BookKitChapterPulseStore`, Wonder Showcase vignettes, and 1-page Review Guide data builder.
enum BioBoardsCatalog {
    static var boardsRootURL: URL? {
        #if SWIFT_PACKAGE
        let pkgBundle: Bundle? = Bundle.module
        #else
        let pkgBundle: Bundle? = nil
        #endif
        #if DEBUG
        let debugSourcePath: String? = #filePath
        #else
        let debugSourcePath: String? = nil
        #endif
        return BookKitBoardCatalog.resolveBoardsDirectory(
            subdirectory: "LivingWorldBook/boards",
            bundle: pkgBundle,
            sourceFilePath: debugSourcePath,
            parentsUpToTargetRoot: 3,
            relativeSourceSubpath: "Resources/LivingWorldBook/boards"
        )
    }

    static let shared: BookKitBoardCatalog = BookKitBoardCatalog.load(
        subject: .biology,
        boardsRootURL: boardsRootURL
    )

    @MainActor
    static let pulseStore = BookKitChapterPulseStore(subjectSlug: "biology")

    /// Chapters aligned directly to Cambridge Lower Secondary Science 8 Biology units (Units 1, 4, 7 & bridges).
    static let cambridgeSpineChapters: Set<Int> = [0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 13, 14, 15]

    static let wonderVignettes: [BookKitWonderVignette] = [
        BookKitWonderVignette(id: "bw-00", chapterNumber: 0, sectionCode: "0.4", widgetId: "leeuwenhoek_scope", label: "Microscope Scale Ladder", caption: "Zoom from 0.1 nm atoms past viruses and bacteria to plant cells.", emblemKey: "orbitalField"),
        BookKitWonderVignette(id: "bw-01", chapterNumber: 1, sectionCode: "1.3", widgetId: "seed_flame3d", label: "ATP Rechargeable Coin", caption: "Watch respiration recharge ADP into usable cellular ATP.", emblemKey: "harmonicWave"),
        BookKitWonderVignette(id: "bw-02", chapterNumber: 2, sectionCode: "2.3", widgetId: "sav_cubes3d", label: "Why Cells Stay Tiny", caption: "Triple a cube’s width and see its SA:V ratio drop threefold.", emblemKey: "euclidCircles"),
        BookKitWonderVignette(id: "bw-03", chapterNumber: 3, sectionCode: "3.2", widgetId: "osmosis_cells", label: "Osmosis & Turgor Pressure", caption: "Compare crisp turgid plant cells with plasmolysed ones.", emblemKey: "forensicScale"),
        BookKitWonderVignette(id: "bw-04", chapterNumber: 4, sectionCode: "4.4", widgetId: "enzyme_conditions", label: "Enzyme Active-Site Curve", caption: "See collision speedup turn into protein unfolding above optimum.", emblemKey: "harmonicWave"),
        BookKitWonderVignette(id: "bw-05", chapterNumber: 5, sectionCode: "5.2", widgetId: "limiting_lab", label: "Limiting Factor Plateau", caption: "Read where light stops limiting and CO₂ takes over.", emblemKey: "earthStrataCompass"),
        BookKitWonderVignette(id: "bw-06", chapterNumber: 6, sectionCode: "6.2", widgetId: "oxidation_ledger", label: "32 ATP vs 2 ATP Ledger", caption: "Compare full aerobic oxidation against anaerobic lactic acid.", emblemKey: "forensicScale"),
        BookKitWonderVignette(id: "bw-08", chapterNumber: 8, sectionCode: "8.3", widgetId: "double_pump", label: "Double-Pump Heart Loops", caption: "Trace thin right-wall lung flow vs thick left-wall body flow.", emblemKey: "logicCircuitGraph"),
        BookKitWonderVignette(id: "bw-09", chapterNumber: 9, sectionCode: "9.3", widgetId: "eye_accommodation_tropism", label: "Eye Lens Accommodation", caption: "Watch ciliary muscles contract and let the lens bulge for near reading.", emblemKey: "euclidCircles"),
        BookKitWonderVignette(id: "bw-10", chapterNumber: 10, sectionCode: "10.1", widgetId: "glucose_thermoregulation", label: "Blood Glucose Thermostat", caption: "Follow insulin and glucagon holding blood sugar steady.", emblemKey: "logicCircuitGraph"),
        BookKitWonderVignette(id: "bw-11", chapterNumber: 11, sectionCode: "11.3", widgetId: "transcription_translation_ribosome", label: "DNA → mRNA → Protein", caption: "Transcribe triplet codons and test silent mutations.", emblemKey: "logicCircuitGraph"),
        BookKitWonderVignette(id: "bw-15", chapterNumber: 15, sectionCode: "15.1", widgetId: "ecosystem_trophic_lab", label: "10% Trophic Energy Pyramid", caption: "Follow 90% respiration heat losses up a food chain.", emblemKey: "earthStrataCompass"),
    ]

    static func reviewGuideData(for chapter: LivingWorldChapter) -> BookKitReviewGuideData {
        let bridge = PhenomenonToMechanismBridge.bridge(forChapter: chapter.number)
        let carefulMistakes = chapter.callouts.filter { $0.kind == "careful" }.map(\.body)
        let candidateTerms = Array(chapter.keyTerms.prefix(8))
        var assignedIndices: Set<Int> = []

        func contextualDefinition(for term: String, in excerpt: String, heading: String) -> String {
            let sentences = excerpt
                .components(separatedBy: CharacterSet(charactersIn: ".\n"))
                .map { $0.trimmingCharacters(in: .whitespacesAndNewlines) }
                .filter { $0.count > 12 }
            if let hit = sentences.first(where: { $0.localizedCaseInsensitiveContains(term) }) {
                return hit + "."
            }
            if let first = sentences.first {
                return "\(heading): \(first)."
            }
            return "\(heading) — \(chapter.title)."
        }

        var sectionTerms: [[BookKitReviewTermPill]] = Array(repeating: [], count: chapter.sections.count)
        for (termIdx, term) in candidateTerms.enumerated() {
            if let secIdx = chapter.sections.firstIndex(where: {
                $0.heading.localizedCaseInsensitiveContains(term) || $0.excerpt.localizedCaseInsensitiveContains(term)
            }) {
                let sec = chapter.sections[secIdx]
                sectionTerms[secIdx].append(
                    BookKitReviewTermPill(
                        id: "bio-ch\(chapter.number)-term-\(termIdx)",
                        label: term,
                        definition: contextualDefinition(for: term, in: sec.excerpt, heading: sec.heading)
                    )
                )
                assignedIndices.insert(termIdx)
            }
        }
        if !chapter.sections.isEmpty {
            let lead = chapter.sections[0]
            for (termIdx, term) in candidateTerms.enumerated() where !assignedIndices.contains(termIdx) {
                sectionTerms[0].append(
                    BookKitReviewTermPill(
                        id: "bio-ch\(chapter.number)-term-\(termIdx)",
                        label: term,
                        definition: contextualDefinition(for: term, in: lead.excerpt, heading: lead.heading)
                    )
                )
            }
        }

        let sections: [BookKitReviewSectionItem] = chapter.sections.enumerated().map { idx, sec in
            let firstSentence = sec.excerpt
                .components(separatedBy: CharacterSet(charactersIn: ".\n"))
                .map { $0.trimmingCharacters(in: .whitespacesAndNewlines) }
                .first(where: { !$0.isEmpty }) ?? sec.heading
            let mistake = idx < carefulMistakes.count ? carefulMistakes[idx] : nil
            return BookKitReviewSectionItem(
                id: sec.id,
                code: "\(chapter.number).\(idx + 1)",
                heading: sec.heading,
                sayBack: firstSentence,
                mistake: mistake,
                terms: sectionTerms[idx],
                anchorId: sec.id
            )
        }
        return BookKitReviewGuideData(
            chapterNumber: chapter.number,
            title: chapter.title,
            subjectKicker: "The Living World · Biology",
            invariant: bridge.ahaMechanismInvariant,
            formulaDisplay: bridge.principleOrEquationDisplay,
            sections: sections,
            learnerName: "Kym"
        )
    }
}
