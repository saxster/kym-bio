import XCTest
@testable import KymBio

final class BioBoardsAndTypingGuideTests: XCTestCase {
    func testBiologyBoardCatalogLoadsAll50BoardsAcrossAll16Chapters() {
        let catalog = BioBoardsCatalog.shared
        XCTAssertEqual(catalog.all.count, 50, "Expected all 50 Biology boards in manifest.json")
        for ch in 0...15 {
            let chapterBoards = catalog.boards(forChapter: ch)
            XCTAssertFalse(chapterBoards.isEmpty, "Chapter \(ch) should have boards")
            XCTAssertNotNil(
                chapterBoards.first(where: { $0.kind == .example }),
                "Chapter \(ch) should have an example board"
            )
            XCTAssertNotNil(
                chapterBoards.first(where: { $0.kind == .mistake }),
                "Chapter \(ch) should have a mistake board"
            )
        }
    }

    func testQuantitativeBioTrapsResolveMistakeBoards() {
        let catalog = BioBoardsCatalog.shared
        for problem in QuantitativeBioEngine.allProblems {
            XCTAssertTrue((0...15).contains(problem.chapterNumber))
            for trap in problem.traps {
                let board = catalog.mistakeBoard(forId: trap.trapName, chapterNumber: problem.chapterNumber)
                XCTAssertNotNil(board, "Trap '\(trap.trapName)' in Ch \(problem.chapterNumber) should resolve a mistake board")
            }
        }
    }

    func testBiologyTypingGuideHintsForMicroUnitsAndGenetics() {
        let hints = ScienceAnswerTypingGuide.hints(for: .biology, expectedText: "50 µm (M = I/A, I^A I^O, 3:1)")
        XCTAssertFalse(hints.isEmpty)
        XCTAssertLessThanOrEqual(hints.count, 3)

        let plain = ScienceAnswerTypingGuide.hints(for: .biology, expectedText: "mitochondria")
        XCTAssertTrue(plain.isEmpty, "Plain prose answer should stay uncluttered")
    }

    func testReviewGuideDataPopulatesAll16Chapters() throws {
        let pack = try SeedPackLoader.loadFromBundle()
        XCTAssertEqual(pack.chapters.count, 16)
        for ch in pack.chapters {
            let guide = BioBoardsCatalog.reviewGuideData(for: ch)
            XCTAssertEqual(guide.chapterNumber, ch.number)
            XCTAssertFalse(guide.sections.isEmpty)
            XCTAssertFalse(guide.invariant.isEmpty)
        }
    }
}
