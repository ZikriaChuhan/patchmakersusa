import PageTitle from "../components/page-title";
import { Embroided, Chenille } from "../../data/portfolio";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Portfolio() {
  return (
    <>
      <PageTitle
        title="Portfolio"
        description="The humble beginnings that made PatchMakers USA a globally trusted custom patches brand"
      />

      <section className="py-12">
        <div className="container">
      <Tabs defaultValue="embroided" className="flex justify-center items-center">
        <TabsList>
          <TabsTrigger value="embroided">Embroided</TabsTrigger>
          <TabsTrigger value="chenille">Chenille</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
        </TabsList>
        <TabsContent value="embroided">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {Embroided.map((group, groupIndex) => (
              <div key={groupIndex} className="grid gap-4">
                {group.map((url, imgIndex) => (
                  <div key={imgIndex}>
                    <img
                      className="h-auto max-w-full rounded-lg object-cover object-center"
                      src={url}
                      alt={`gallery-photo-${groupIndex}-${imgIndex}`}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="chenille">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {Chenille.map((group, groupIndex) => (
              <div key={groupIndex} className="grid gap-4">
                {group.map((url, imgIndex) => (
                  <div key={imgIndex}>
                    <img
                      className="h-auto max-w-full rounded-lg object-cover object-center"
                      src={url}
                      alt={`gallery-photo-${groupIndex}-${imgIndex}`}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="password">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {Chenille.map((group, groupIndex) => (
              <div key={groupIndex} className="grid gap-4">
                {group.map((url, imgIndex) => (
                  <div key={imgIndex}>
                    <img
                      className="h-auto max-w-full rounded-lg object-cover object-center"
                      src={url}
                      alt={`gallery-photo-${groupIndex}-${imgIndex}`}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>

        </div>
      </section>
    </>
  );
}
