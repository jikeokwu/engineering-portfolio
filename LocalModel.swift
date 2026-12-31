// Test-only model adapter. The site never includes this binary.
import Foundation
import FoundationModels

@main struct LocalModel {
    static func main() async throws {
        let input = FileHandle.standardInput.readDataToEndOfFile()
        let request = try JSONDecoder().decode([String:String].self, from: input)
        guard let context = request["context"], let question = request["question"] else { exit(2) }
        let session = LanguageModelSession(instructions: context)
        let reply = try await session.respond(to: "Answer the question with the relevant facts from the public project notes. Use plain text only, with no tags. Question: " + question, schema: GenerationSchema(type: GeneratedContent.self, properties: [.init(name: "answer", description: "One plain sentence without markup", type: String.self)]), options: GenerationOptions(sampling: .greedy, maximumResponseTokens: 180))
        print(try reply.content.value(String.self, forProperty: "answer"))
    }
}
