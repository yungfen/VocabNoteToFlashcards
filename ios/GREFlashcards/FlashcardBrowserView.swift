import SwiftUI
import SwiftData

// Main flashcard browser — mirrors the web app layout
// Top: header (title + stats) → progress bar → settings row
// Middle: ← card → (with flip and swipe gesture)
// Bottom: position indicator → rating area (buttons or swipe hint)
struct FlashcardBrowserView: View {
    @Environment(\.modelContext) private var context
    @Query private var allCards: [Card]

    @State private var displayCards: [Card] = []
    @State private var currentIndex: Int = 0
    @State private var isFlipped: Bool = false
    @State private var ratingMode: RatingMode = .both
    @State private var sortMode: SortMode = .original
    @State private var showOnlyUnknown: Bool = false

    // Card transition animation state
    @State private var cardOffset: CGFloat = 0
    @State private var cardOpacity: Double = 1

    // Swipe-to-rate state
    @State private var dragOffset: CGFloat = 0

    // MARK: - Derived
    var knownCount: Int   { allCards.filter { $0.familiarity == "known"  }.count }
    var reviewCount: Int  { allCards.filter { $0.familiarity == "review" }.count }
    var currentCard: Card? {
        guard currentIndex < displayCards.count else { return nil }
        return displayCards[currentIndex]
    }

    // MARK: - Body
    var body: some View {
        ZStack {
            AppColor.paper.ignoresSafeArea()

            VStack(spacing: 0) {
                headerRow
                progressBarView
                settingsRow
                Spacer(minLength: 8)
                cardAreaView
                Spacer(minLength: 6)
                positionIndicator
                ratingAreaView
            }
        }
        .onAppear { rebuildDisplayCards() }
        .onChange(of: allCards)         { _, _ in rebuildDisplayCards() }
        .onChange(of: showOnlyUnknown)  { _, _ in resetToStart() }
        .onChange(of: sortMode)         { _, _ in resetToStart() }
    }

    // MARK: - Header
    private var headerRow: some View {
        HStack(alignment: .center, spacing: 12) {
            Text("GRE 生字")
                .font(AppFont.display(20))
                .foregroundColor(AppColor.ink)

            Spacer()

            statChip(label: "已熟",   count: knownCount,        color: AppColor.ink)
            statChip(label: "待複習", count: reviewCount,       color: AppColor.red)
            statChip(label: "總數",   count: allCards.count,   color: AppColor.ink)
        }
        .padding(.horizontal, 16)
        .padding(.top, 12)
        .padding(.bottom, 10)
        .background(AppColor.paper)
        .overlay(Rectangle().fill(AppColor.line).frame(height: 1), alignment: .bottom)
    }

    private func statChip(label: String, count: Int, color: Color) -> some View {
        VStack(spacing: 1) {
            Text("\(count)")
                .font(AppFont.body(15, weight: .semibold))
                .foregroundColor(color)
            Text(label)
                .font(AppFont.body(10))
                .foregroundColor(AppColor.ink.opacity(0.5))
        }
    }

    // MARK: - Progress bar
    private var progressBarView: some View {
        GeometryReader { geo in
            ZStack(alignment: .leading) {
                Rectangle().fill(AppColor.line)
                if allCards.count > 0 {
                    Rectangle()
                        .fill(AppColor.ink)
                        .frame(width: geo.size.width * CGFloat(knownCount) / CGFloat(allCards.count))
                        .animation(.easeInOut(duration: 0.4), value: knownCount)
                }
            }
        }
        .frame(height: 3)
    }

    // MARK: - Settings row
    private var settingsRow: some View {
        HStack(spacing: 10) {
            // Sort picker
            Menu {
                ForEach(SortMode.allCases) { mode in
                    Button(mode.rawValue) { sortMode = mode }
                }
            } label: {
                HStack(spacing: 4) {
                    Image(systemName: "arrow.up.arrow.down")
                        .font(AppFont.body(11))
                    Text(sortMode.rawValue)
                        .font(AppFont.body(12))
                }
                .foregroundColor(AppColor.ink)
                .padding(.horizontal, 10)
                .padding(.vertical, 6)
                .background(AppColor.line.opacity(0.5))
                .clipShape(RoundedRectangle(cornerRadius: 6))
            }

            // Only unknown toggle
            Button {
                showOnlyUnknown.toggle()
            } label: {
                HStack(spacing: 4) {
                    Image(systemName: showOnlyUnknown ? "checkmark.circle.fill" : "circle")
                        .font(AppFont.body(12))
                    Text("只練未熟")
                        .font(AppFont.body(12))
                }
                .foregroundColor(showOnlyUnknown ? AppColor.red : AppColor.ink.opacity(0.6))
                .padding(.horizontal, 10)
                .padding(.vertical, 6)
                .background(showOnlyUnknown ? AppColor.redSoft : AppColor.line.opacity(0.5))
                .clipShape(RoundedRectangle(cornerRadius: 6))
            }

            Spacer()

            // Rating mode picker
            Menu {
                ForEach(RatingMode.allCases) { mode in
                    Button(mode.rawValue) { ratingMode = mode }
                }
            } label: {
                HStack(spacing: 4) {
                    Image(systemName: "hand.draw")
                        .font(AppFont.body(11))
                    Text(ratingMode.rawValue)
                        .font(AppFont.body(12))
                }
                .foregroundColor(AppColor.ink)
                .padding(.horizontal, 10)
                .padding(.vertical, 6)
                .background(AppColor.line.opacity(0.5))
                .clipShape(RoundedRectangle(cornerRadius: 6))
            }
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 8)
        .background(AppColor.paper)
        .overlay(Rectangle().fill(AppColor.line).frame(height: 1), alignment: .bottom)
    }

    // MARK: - Card area
    private var cardAreaView: some View {
        HStack(spacing: 0) {
            // Left arrow
            Button(action: previousCard) {
                Image(systemName: "chevron.left")
                    .font(.system(size: 20, weight: .medium))
                    .foregroundColor(AppColor.ink.opacity(currentIndex > 0 ? 0.8 : 0.2))
                    .frame(width: 44, height: 44)
            }
            .disabled(currentIndex == 0)

            // Card or completion screen
            Group {
                if let card = currentCard {
                    FlashcardView(card: card, isFlipped: isFlipped)
                        .offset(x: cardOffset + dragOffset * 0.25)
                        .opacity(cardOpacity)
                        .overlay(dragLabel, alignment: .top)
                        .onTapGesture {
                            withAnimation(.easeInOut(duration: 0.3)) { isFlipped.toggle() }
                        }
                        .gesture(swipeGesture(for: card))
                } else {
                    completionView
                }
            }
            .frame(maxWidth: .infinity)

            // Right arrow
            Button(action: nextCard) {
                Image(systemName: "chevron.right")
                    .font(.system(size: 20, weight: .medium))
                    .foregroundColor(AppColor.ink.opacity(currentIndex < displayCards.count - 1 ? 0.8 : 0.2))
                    .frame(width: 44, height: 44)
            }
            .disabled(currentIndex >= displayCards.count - 1)
        }
        .padding(.horizontal, 4)
    }

    // Drag label shown while swiping
    @ViewBuilder
    private var dragLabel: some View {
        if abs(dragOffset) > 50, ratingMode != .buttons {
            Text(dragOffset > 0 ? "已熟 ✓" : "待複習")
                .font(AppFont.body(13, weight: .semibold))
                .foregroundColor(dragOffset > 0 ? AppColor.ink : AppColor.red)
                .padding(.horizontal, 12)
                .padding(.vertical, 6)
                .background(
                    dragOffset > 0 ? AppColor.ink.opacity(0.1) : AppColor.redSoft
                )
                .clipShape(RoundedRectangle(cornerRadius: 8))
                .padding(.top, 12)
                .transition(.opacity.animation(.easeInOut(duration: 0.15)))
        }
    }

    private func swipeGesture(for card: Card) -> some Gesture {
        guard ratingMode != .buttons else { return AnyGesture(DragGesture().onChanged { _ in }) }
        return AnyGesture(
            DragGesture(minimumDistance: 10)
                .onChanged { value in
                    dragOffset = value.translation.width
                }
                .onEnded { value in
                    let threshold: CGFloat = 90
                    let tx = value.translation.width
                    withAnimation(.spring(response: 0.3)) { dragOffset = 0 }
                    if tx > threshold {
                        rate(card: card, familiarity: "known")
                    } else if tx < -threshold {
                        rate(card: card, familiarity: "review")
                    }
                }
        )
    }

    // MARK: - Position indicator
    private var positionIndicator: some View {
        Text(displayCards.isEmpty ? "0 / 0" : "\(min(currentIndex + 1, displayCards.count)) / \(displayCards.count)")
            .font(AppFont.body(13))
            .foregroundColor(AppColor.ink.opacity(0.45))
            .padding(.vertical, 6)
    }

    // MARK: - Rating area
    @ViewBuilder
    private var ratingAreaView: some View {
        if let card = currentCard {
            if ratingMode != .swipe {
                HStack(spacing: 16) {
                    ratingButton(label: "待複習", isKnown: false) {
                        rate(card: card, familiarity: "review")
                    }
                    ratingButton(label: "已熟", isKnown: true) {
                        rate(card: card, familiarity: "known")
                    }
                }
                .padding(.horizontal, 32)
                .padding(.bottom, 24)
                .padding(.top, 6)
            } else {
                Text("← 待複習　已熟 →")
                    .font(AppFont.body(13))
                    .foregroundColor(AppColor.ink.opacity(0.35))
                    .padding(.vertical, 20)
            }
        } else {
            Spacer().frame(height: 60)
        }
    }

    private func ratingButton(label: String, isKnown: Bool, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Text(label)
                .font(AppFont.body(15, weight: .medium))
                .foregroundColor(isKnown ? AppColor.paper : AppColor.red)
                .frame(maxWidth: .infinity)
                .padding(.vertical, 14)
                .background(isKnown ? AppColor.ink : AppColor.paper)
                .clipShape(RoundedRectangle(cornerRadius: 8))
                .overlay(
                    RoundedRectangle(cornerRadius: 8)
                        .stroke(isKnown ? AppColor.ink : AppColor.red, lineWidth: 1.5)
                )
        }
    }

    // MARK: - Completion screen
    private var completionView: some View {
        let allKnown = !allCards.isEmpty && allCards.allSatisfy { $0.familiarity == "known" }
        return VStack(spacing: 16) {
            Text(allKnown ? "🎉" : "✅")
                .font(.system(size: 52))
            Text(allKnown ? "全部熟透了！" : "這輪走完了！")
                .font(AppFont.display(22))
                .foregroundColor(AppColor.ink)
            Text(allKnown
                 ? "可以洗牌再鞏固，或從頭再來。"
                 : "已熟 \(knownCount) 張，待複習 \(reviewCount) 張。")
                .font(AppFont.body(14))
                .foregroundColor(AppColor.ink.opacity(0.6))
                .multilineTextAlignment(.center)

            if !allKnown {
                Button("只練未熟") {
                    showOnlyUnknown = true
                    resetToStart()
                }
                .buttonStyle(CompletionButtonStyle(isPrimary: false))
            }
            Button(allKnown ? "洗牌再練" : "從頭再來") {
                if allKnown { sortMode = .shuffled }
                resetToStart()
            }
            .buttonStyle(CompletionButtonStyle(isPrimary: true))
        }
        .padding(28)
        .frame(maxWidth: .infinity)
        .background(AppColor.paper)
        .clipShape(RoundedRectangle(cornerRadius: 12))
        .overlay(RoundedRectangle(cornerRadius: 12).stroke(AppColor.line, lineWidth: 1))
        .padding(.horizontal, 20)
    }

    // MARK: - Actions
    private func previousCard() {
        guard currentIndex > 0 else { return }
        transitionCard(direction: .backward)
        currentIndex -= 1
        isFlipped = false
    }

    private func nextCard() {
        if currentIndex >= displayCards.count - 1 {
            // Show completion — set index past the end
            withAnimation(.easeInOut(duration: 0.2)) {
                cardOpacity = 0
            }
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.2) {
                currentIndex = displayCards.count
                withAnimation(.easeInOut(duration: 0.2)) { cardOpacity = 1 }
            }
            return
        }
        transitionCard(direction: .forward)
        currentIndex += 1
        isFlipped = false
    }

    private enum Direction { case forward, backward }

    private func transitionCard(direction: Direction) {
        let outX: CGFloat = direction == .forward ? -40 : 40
        let inX: CGFloat  = direction == .forward ?  40 : -40
        withAnimation(.easeInOut(duration: 0.18)) {
            cardOffset = outX
            cardOpacity = 0
        }
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.18) {
            cardOffset = inX
        }
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.2) {
            withAnimation(.easeInOut(duration: 0.18)) {
                cardOffset = 0
                cardOpacity = 1
            }
        }
    }

    private func rate(card: Card, familiarity: String) {
        card.familiarity = familiarity
        let log = ReviewLog(card: card, rating: familiarity)
        context.insert(log)
        try? context.save()
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.28) {
            nextCard()
        }
    }

    // MARK: - Display list management
    private func rebuildDisplayCards() {
        var cards = showOnlyUnknown
            ? allCards.filter { $0.familiarity != "known" || $0.isDuplicate }
            : Array(allCards)

        switch sortMode {
        case .original:
            cards.sort {
                $0.sourcePage != $1.sourcePage
                    ? $0.sourcePage < $1.sourcePage
                    : $0.dateAdded < $1.dateAdded
            }
        case .newest:
            cards.sort { $0.dateAdded > $1.dateAdded }
        case .oldest:
            cards.sort { $0.dateAdded < $1.dateAdded }
        case .shuffled:
            cards.shuffle()
        }
        displayCards = cards
    }

    private func resetToStart() {
        rebuildDisplayCards()
        currentIndex = 0
        isFlipped = false
    }
}

// MARK: - Completion button style
struct CompletionButtonStyle: ButtonStyle {
    let isPrimary: Bool
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .font(AppFont.body(15, weight: .medium))
            .foregroundColor(isPrimary ? AppColor.paper : AppColor.ink)
            .frame(maxWidth: .infinity)
            .padding(.vertical, 12)
            .background(isPrimary ? AppColor.ink : Color.clear)
            .clipShape(RoundedRectangle(cornerRadius: 8))
            .overlay(RoundedRectangle(cornerRadius: 8).stroke(AppColor.ink, lineWidth: 1.5))
            .scaleEffect(configuration.isPressed ? 0.97 : 1)
            .animation(.easeInOut(duration: 0.1), value: configuration.isPressed)
    }
}
