import { Feather } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { Pagination } from "../types/types";

type Props = {
  onSuccess: (page: number) => Promise<void>;
  pagination: Pagination;
};

export function PaginationComponent({ onSuccess, pagination }: Props) {
  const disabledPrev = pagination.pageNumber <= 1;
  const disabledNext = pagination.pageNumber >= pagination.totalPages;
  return (
    <View>
      <View
        style={{
          flexDirection: "row",
          alignSelf: "center",
          margin: 13,
          alignItems: "center",
          gap: 15,
        }}
      >
        <TouchableOpacity
          onPress={() => onSuccess(1)}
          disabled={disabledPrev}
          style={{
            opacity: disabledPrev ? 0.3 : 1,
            borderWidth: 1,
            borderRadius: 7,
          }}
        >
          <Feather name="chevrons-left" size={30} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => onSuccess(pagination.pageNumber - 1)}
          disabled={disabledPrev}
          style={{
            opacity: disabledPrev ? 0.3 : 1,
            borderWidth: 1,
            borderRadius: 7,
          }}
        >
          <Feather name="chevron-left" size={30} />
        </TouchableOpacity>
        <Text style={{ fontSize: 20, fontWeight: "bold" }}>
          {pagination.pageNumber}
        </Text>
        <TouchableOpacity
          disabled={disabledNext}
          onPress={() => onSuccess(pagination.pageNumber + 1)}
          style={{
            opacity: disabledNext ? 0.3 : 1,
            borderWidth: 1,
            borderRadius: 7,
          }}
        >
          <Feather name="chevron-right" size={30} />
        </TouchableOpacity>
        <TouchableOpacity
          disabled={disabledNext}
          onPress={() => onSuccess(pagination.totalPages)}
          style={{
            opacity: disabledNext ? 0.3 : 1,
            borderWidth: 1,
            borderRadius: 7,
          }}
        >
          <Feather name="chevrons-right" size={30} />
        </TouchableOpacity>
      </View>
      <Text
        style={{
          textAlign: "center",
          margin: 7,
          fontFamily: "QuickSand-Semibold",
        }}
      >
        Página {pagination.pageNumber} de {pagination.totalPages}
      </Text>
    </View>
  );
}
