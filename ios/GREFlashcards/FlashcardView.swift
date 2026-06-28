import SwiftUI

// Individual card view — front (word + brush) and back (pos + zh + def + syn + notes)
struct FlashcardView: View {
    let card: Card
    let isFlipped: Bool

    @State private var brushScale: CGFloat = 0

    var body: some View {
        ZStack {
            frontFace
                .rotation3DEffect(.degrees(isFlipped ? -180 : 0), axis: (0, 1, 0))
                .opacity(isFlipped ? 0 : 1)

            backFace
                .rotation3DEffect(.degrees(isFlipped ? 0 : 180), axis: (0, 1, 0))
                .opacity(isFlipped ? 1 : 0)
        }
        .animation(.easeInOut(duration: 0.35), value: isFlipped)
        .frame(maxWidth: .infinity)
        .frame(height: 340)
        .background(AppColor.paper)
        .clipShape(RoundedRectangle(cornerRadius: 10))
        .overlay(
            RoundedRectangle(cornerRadius: 10)
                .stroke(AppColor.line, lineWidth: 1)
        )
        .onChange(of: card.word) { _, _ in resetBrush() }
    }

    // MARK: - Front
    private var frontFace: some View {
        VStack(alignment: .leading, spacing: 0) {
            // ⭐ duplicate badge
            if card.isDuplicate {
                Text("⭐")
                    .font(AppFont.body(13))
                    .foregroundColor(AppColor.red)
                    .padding(.bottom, 4)
            } else {
                Spacer().frame(height: 19)
            }

            Spacer()

            VStack(spacing: 10) {
                Text(card.word)
                    .font(AppFont.display(38))
                    .foregroundColor(AppColor.ink)
                    .frame(maxWidth: .infinity, alignment: .center)
                    .multilineTextAlignment(.center)

                // Red highlight brush sweeping in from left
                GeometryReader { geo in
                    Rectangle()
                        .fill(AppColor.redSoft)
                        .frame(width: geo.size.width * brushScale, height: 10)
                        .cornerRadius(3)
                        .frame(maxWidth: .infinity, alignment: .leading)
                }
                .frame(height: 10)
                .onAppear { resetBrush() }
            }

            Spacer()

            Text("點擊翻面")
                .font(AppFont.body(12))
                .foregroundColor(AppColor.ink.opacity(0.3))
                .frame(maxWidth: .infinity, alignment: .center)
        }
        .padding(.horizontal, 24)
        .padding(.vertical, 20)
    }

    // MARK: - Back
    private var backFace: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 14) {
                // POS chip — top left
                Text(card.pos)
                    .font(AppFont.body(12))
                    .foregroundColor(AppColor.ink.opacity(0.6))
                    .padding(.horizontal, 8)
                    .padding(.vertical, 3)
                    .background(AppColor.line)
                    .clipShape(RoundedRectangle(cornerRadius: 4))

                // Chinese meaning
                Text(card.zhMeaning)
                    .font(AppFont.display(28))
                    .foregroundColor(AppColor.red)
                    .fixedSize(horizontal: false, vertical: true)

                Rectangle()
                    .fill(AppColor.line)
                    .frame(height: 1)

                // English definition
                Text(card.enDefinition)
                    .font(AppFont.body(14))
                    .foregroundColor(AppColor.ink.opacity(0.85))
                    .fixedSize(horizontal: false, vertical: true)

                // Synonyms
                if !card.synonyms.isEmpty {
                    VStack(alignment: .leading, spacing: 6) {
                        Text("同義詞")
                            .font(AppFont.body(11))
                            .foregroundColor(AppColor.ink.opacity(0.4))

                        FlowLayout(spacing: 6) {
                            ForEach(card.synonyms, id: \.self) { syn in
                                Text(syn)
                                    .font(AppFont.body(12))
                                    .foregroundColor(AppColor.ink.opacity(0.7))
                                    .padding(.horizontal, 8)
                                    .padding(.vertical, 3)
                                    .background(AppColor.line.opacity(0.6))
                                    .clipShape(RoundedRectangle(cornerRadius: 4))
                            }
                        }
                    }
                }

                // Notes
                if let notes = card.notes, !notes.isEmpty {
                    HStack(alignment: .top, spacing: 6) {
                        Text("💡")
                            .font(AppFont.body(12))
                        Text(notes)
                            .font(AppFont.body(13))
                            .italic()
                            .foregroundColor(AppColor.ink.opacity(0.65))
                            .fixedSize(horizontal: false, vertical: true)
                    }
                    .padding(10)
                    .background(AppColor.line.opacity(0.35))
                    .clipShape(RoundedRectangle(cornerRadius: 6))
                }
            }
            .padding(.horizontal, 20)
            .padding(.vertical, 18)
            .frame(maxWidth: .infinity, alignment: .leading)
        }
    }

    // MARK: - Helpers
    private func resetBrush() {
        brushScale = 0
        withAnimation(.easeOut(duration: 0.4).delay(0.15)) {
            brushScale = 1
        }
    }
}

// MARK: - FlowLayout (wrapping HStack for synonyms)
struct FlowLayout: Layout {
    var spacing: CGFloat = 6

    func sizeThatFits(proposal: ProposedViewSize, subviews: Subviews, cache: inout Void) -> CGSize {
        let maxWidth = proposal.width ?? 300
        var x: CGFloat = 0
        var y: CGFloat = 0
        var rowHeight: CGFloat = 0

        for subview in subviews {
            let size = subview.sizeThatFits(.unspecified)
            if x + size.width > maxWidth, x > 0 {
                y += rowHeight + spacing
                x = 0
                rowHeight = 0
            }
            x += size.width + spacing
            rowHeight = max(rowHeight, size.height)
        }
        return CGSize(width: maxWidth, height: y + rowHeight)
    }

    func placeSubviews(in bounds: CGRect, proposal: ProposedViewSize, subviews: Subviews, cache: inout Void) {
        var x = bounds.minX
        var y = bounds.minY
        var rowHeight: CGFloat = 0

        for subview in subviews {
            let size = subview.sizeThatFits(.unspecified)
            if x + size.width > bounds.maxX, x > bounds.minX {
                y += rowHeight + spacing
                x = bounds.minX
                rowHeight = 0
            }
            subview.place(at: CGPoint(x: x, y: y), proposal: ProposedViewSize(size))
            x += size.width + spacing
            rowHeight = max(rowHeight, size.height)
        }
    }
}
