import SwiftUI

// MARK: - Design tokens matching gre-flashcards.jsx
// PAPER=#FBFAF6  INK=#1F3A5F  RED=#D7263D  RED_SOFT=rgba(215,38,61,0.22)  LINE=#E4E0D4

enum AppColor {
    static let paper   = Color(red: 0.984, green: 0.980, blue: 0.965)  // #FBFAF6
    static let ink     = Color(red: 0.122, green: 0.227, blue: 0.373)  // #1F3A5F
    static let red     = Color(red: 0.843, green: 0.149, blue: 0.239)  // #D7263D
    static let redSoft = Color(red: 0.843, green: 0.149, blue: 0.239).opacity(0.22)
    static let line    = Color(red: 0.894, green: 0.878, blue: 0.831)  // #E4E0D4
}

enum AppFont {
    // Georgia serif — used for word (front) and zh meaning (back)
    static func display(_ size: CGFloat) -> Font {
        .custom("Georgia", size: size)
    }

    // System sans-serif — used for all UI / body text
    static func body(_ size: CGFloat, weight: Font.Weight = .regular) -> Font {
        .system(size: size, weight: weight, design: .default)
    }
}

// MARK: - Rating mode
enum RatingMode: String, CaseIterable, Identifiable {
    case swipe   = "滑動"
    case buttons = "按鈕"
    case both    = "兩者"
    var id: String { rawValue }
}

// MARK: - Sort mode
enum SortMode: String, CaseIterable, Identifiable {
    case original = "原始順序"
    case newest   = "最新加入"
    case oldest   = "最舊加入"
    case shuffled = "洗牌"
    var id: String { rawValue }
}
