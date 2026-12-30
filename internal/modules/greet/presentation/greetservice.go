package presentation

type GreetService struct{}

func (g *GreetService) Greet(name string) string {
	return "Hello " + name + "!"
}
func (g *GreetService) GreetMe(name string) string {
	return "Hello " + "gabe" + "!"
}
