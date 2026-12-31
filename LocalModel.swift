// Test-only model adapter. The site never includes this binary.
import Foundation
import FoundationModels

@main struct LocalModel {
    static func main() async throws {
        let input = FileHandle.standardInput.readDataToEndOfFile()
        let request = try JSONDecoder().decode([String:String].self, from: input)
        guard let context = request["context"], let question = request["question"] else { exit(2) }
        let session = LanguageModelSession(instructions: context)
        let reply = try await session.respond(to: "Reply in one short plain-text sentence, without tags or markup. Name the project. If the measurement is missing, say it is unknown. Question: " + question, options: GenerationOptions(sampling: .greedy, maximumResponseTokens: 180))
        print(reply.content)
    }
}
