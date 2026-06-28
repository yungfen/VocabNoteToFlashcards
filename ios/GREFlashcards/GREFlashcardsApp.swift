import SwiftUI
import SwiftData

@main
struct GREFlashcardsApp: App {
    var body: some Scene {
        WindowGroup {
            ContentView()
        }
        .modelContainer(for: [Card.self, ReviewLog.self])
    }
}
