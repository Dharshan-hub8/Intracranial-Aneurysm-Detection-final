import { Card, CardContent } from "@/components/ui/card"

const stats = [
  {
    value: "99.2%",
    label: "Detection Accuracy",
    description: "Validated across 10,000+ medical cases",
  },
  {
    value: "75%",
    label: "Time Reduction",
    description: "Faster diagnosis compared to traditional methods",
  },
  {
    value: "50K+",
    label: "Training Images",
    description: "Diverse dataset for robust AI performance",
  },
  {
    value: "500+",
    label: "Medical Centers",
    description: "Trusted by healthcare institutions worldwide",
  },
]

export function StatsSection() {
  return (
    <section className="py-20 sm:py-32 bg-secondary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">Proven Results</h2>
          <p className="text-lg text-muted-foreground text-balance">
            Our AI technology delivers exceptional performance metrics validated by medical professionals.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center border-border/50 bg-background/50 backdrop-blur">
              <CardContent className="pt-8 pb-8">
                <div className="text-4xl font-bold text-secondary mb-2">{stat.value}</div>
                <div className="text-lg font-semibold text-foreground mb-2">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.description}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
