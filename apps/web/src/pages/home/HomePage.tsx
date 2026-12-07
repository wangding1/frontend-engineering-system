import { Card, PageTitle } from "@fes-test/ui"

export function HomePage() {
  return (
    <main>
      <PageTitle title="fes-test" subtitle="工程管理实战" />

      <Card>
        <p className="text-sm leading-6 text-surface-900/70">这是首页，欢迎👏</p>
      </Card>
    </main>
  )
}
