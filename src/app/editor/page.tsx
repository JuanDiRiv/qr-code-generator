import { EditorPageClient } from "./pageClient";

export default function EditorPage({
    searchParams,
}: {
    searchParams: Record<string, string | string[] | undefined>;
}) {
    return <EditorPageClient searchParams={searchParams} />;
}
