// Test-only model adapter. The site never includes this binary.
import Foundation
import FoundationModels

@Generable struct ResponseText {
    @Guide(description: "One sentence of plain prose without XML tags or markup")
    var answer: String
}

@main struct LocalModel {
    static func main() async throws {
        let input = FileHandle.standardInput.readDataToEndOfFile()
        let request = try JSONDecoder().decode([String:String].self, from: input)
        guard let context = request["context"], let question = request["question"] else { exit(2) }
        let session = LanguageModelSession(instructions: context)
        let reply = try await session.respond(to: "Answer the question with the relevant facts from the public project notes. Use plain text only, with no tags. Question: " + question, generating: ResponseText.self, options: GenerationOptions(sampling: .greedy, maximumResponseTokens: 180))
        print(reply.content.answer)
    }
}
