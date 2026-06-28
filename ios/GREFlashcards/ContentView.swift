import SwiftUI
import SwiftData

struct ContentView: View {
    @Environment(\.modelContext) private var modelContext
    @State private var seeded = false

    var body: some View {
        FlashcardBrowserView()
            .task {
                guard !seeded else { return }
                seeded = true
                SeedData.seedIfNeeded(modelContext)
            }
    }
}
